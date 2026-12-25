import { useEffect, useRef, useState, type FormEvent } from "react";
import { currentTheme } from "../theme";

declare global {
  interface Window {
    hcaptcha?: { reset(): void };
  }
}

interface Props {
  /** Web3Forms access key. It decides which inbox gets the message, and is designed to be public. */
  accessKey: string;
  fromName: string;
  /** Fixed subject prefix: one stable string for inbox filters, since Web3Forms senders vary. */
  subjectPrefix: string;
}

interface Status {
  kind?: "ok" | "err";
  text: string;
}

export function ContactForm({ accessKey, fromName, subjectPrefix }: Props) {
  const captcha = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>({ text: "" });
  const [sending, setSending] = useState(false);

  // Web3Forms' hCaptcha proxy (free plan, no site key) looks for the widget's div when its
  // script runs, and hCaptcha reads the theme then too.
  useEffect(() => {
    if (currentTheme() === "dark") captcha.current?.setAttribute("data-theme", "dark");
    const script = document.createElement("script");
    script.src = "https://web3forms.com/client/script.js";
    document.body.append(script);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return;
    if ("h-captcha-response" in data && !data["h-captcha-response"]) {
      setStatus({ kind: "err", text: "Please complete the captcha first." });
      return;
    }
    setSending(true);
    setStatus({ text: "Sending…" });
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: accessKey,
          from_name: fromName,
          subject: `${subjectPrefix}: ${data.subject}`,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message || "Submission failed");
      form.reset();
      setStatus({ kind: "ok", text: "Thanks, your message was sent. I'll get back to you soon." });
    } catch {
      setStatus({ kind: "err", text: "Something went wrong sending that. Please try again in a minute." });
    } finally {
      setSending(false);
      // Each hCaptcha token is single-use; a fresh challenge is needed for the next send.
      try {
        window.hcaptcha?.reset();
      } catch {
        // Throws if the widget never rendered; there is nothing to reset then.
      }
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="row2">
        <label>Name
          <input type="text" name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>Email
          <input type="email" name="email" autoComplete="email" required maxLength={200} />
        </label>
      </div>
      <label>Subject
        <input type="text" name="subject" required maxLength={200} />
      </label>
      <label>Description
        <textarea name="message" required maxLength={5000} />
      </label>
      <label className="hp" aria-hidden="true">Leave this empty
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="h-captcha" data-captcha="true" ref={captcha} />
      <div><button className="btn primary" type="submit" disabled={sending}>Send message</button></div>
      <p className={status.kind ? `form-status ${status.kind}` : "form-status"} role="status" aria-live="polite">{status.text}</p>
    </form>
  );
}
