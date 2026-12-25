import { ContactForm } from "../../../components/ContactForm";
import { PageHead } from "../../../components/PageHead";
import type { PageMeta } from "../../../types";

export const meta: PageMeta = {
  title: "Contact · Carter Carlson",
  description: "Get in touch with Carter Carlson about engineering roles, consulting or collaboration.",
  nav: "contact",
};

export default function Contact() {
  return (
    <>
      <PageHead
        eyebrow="Contact"
        title="Get in touch"
        lede="Send a note about hiring, consulting or something you're building, and I'll reply by email."
      />

      <ContactForm
        accessKey="4d261e84-1815-484d-8899-b93e95ea2a9a"
        fromName="pegahcarter.github.io"
        subjectPrefix="Portfolio contact"
      />

      <section>
        <p className="muted">Prefer something else? I'm on <a href="https://github.com/pegahcarter">GitHub</a>.</p>
      </section>
    </>
  );
}
