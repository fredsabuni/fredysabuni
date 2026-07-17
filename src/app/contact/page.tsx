import type { Metadata } from "next";
import { contact } from "@/lib/content";
import { Container, Kicker } from "@/components/ui";
import { MaskText, Reveal } from "@/components/motion";
import { ContactForm } from "@/components/contact/form";

export const metadata: Metadata = {
  title: "Contact",
  description: contact.body,
};

export default function ContactPage() {
  return (
    <section className="py-16 md:py-24">
      <Container className="grid gap-14 md:grid-cols-[1fr_460px] md:gap-20">
        {/* left: intro + channels */}
        <div>
          <Reveal y={14}>
            <Kicker>Contact</Kicker>
          </Reveal>
          <MaskText
            as="h1"
            className="display display-xl mt-6 max-w-[14ch] text-[var(--text)]"
            lines={["Let us build", "something that matters."]}
            delay={0.05}
          />
          <Reveal delay={0.25} className="mt-8 max-w-[52ch] text-[17px] leading-relaxed text-[var(--text-body)]">
            {contact.body}
          </Reveal>

          <div className="mt-12 flex flex-col divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {contact.channels.map((c, i) => (
              <Reveal key={c.label} delay={0.3 + i * 0.06}>
                <a
                  href={c.href}
                  {...(c.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center justify-between py-5"
                >
                  <span className="mono-label">{c.label}</span>
                  <span className="flex items-center gap-3 text-[15px] text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                    {c.value}
                    <span className="text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100">
                      →
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.5} className="mt-10 flex flex-col gap-3">
            <MetaRow label="Location" value={contact.meta.location} />
            <MetaRow label="Languages" value={contact.meta.languages} />
          </Reveal>
        </div>

        {/* right: form card */}
        <Reveal delay={0.15} y={30}>
          <div className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--bg-elevated)] p-7 md:sticky md:top-28 md:p-9">
            <p className="mono-label mb-6 text-[var(--accent)]">/ Send a note</p>
            <ContactForm />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 md:flex-row md:gap-4">
      <span className="mono-label w-24 flex-none">{label}</span>
      <span className="text-[14px] text-[var(--text-body)]">{value}</span>
    </div>
  );
}
