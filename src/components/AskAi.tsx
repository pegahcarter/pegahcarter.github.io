import { useState } from "react";

const ASSISTANTS = [
  ["Claude", "https://claude.ai/new?q="],
  ["ChatGPT", "https://chatgpt.com/?q="],
  ["Perplexity", "https://www.perplexity.ai/search?q="],
  ["Grok", "https://grok.com/?q="],
] as const;

/** Floating button that opens the visitor's own assistant with a question about the site. */
export function AskAi({ prompt }: { prompt: string }) {
  const [status, setStatus] = useState("");

  // The clipboard needs a secure context and permission; without them, show the text instead.
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("Copied. Paste it into any AI assistant.");
    } catch {
      window.prompt("Copy this prompt:", prompt);
    }
  }

  return (
    <>
      <button className="ask-fab no-print" type="button" popoverTarget="ask-ai">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 3l1.8 5.2L17 10l-5.2 1.8L10 17l-1.8-5.2L3 10l5.2-1.8z" /><path d="M18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z" /></svg>
        <span>Ask your AI about me</span>
      </button>
      <div className="ask-panel" id="ask-ai" popover="auto">
        <p className="ask-title">Ask your AI about me</p>
        <p className="ask-note">Opens the assistant you already use with a question about my work. You see the prompt before it sends, except on Perplexity.</p>
        <nav aria-label="AI assistants">
          {ASSISTANTS.map(([name, url]) => (
            <a key={name} href={url + encodeURIComponent(prompt)} target="_blank" rel="noopener" title={prompt}>{name}</a>
          ))}
          <button className="link-btn" type="button" title="Copy the prompt for any other assistant" onClick={copy}>Copy prompt</button>
        </nav>
        <p className="copy-status" role="status" aria-live="polite">{status}</p>
      </div>
    </>
  );
}
