import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/content";
import { Container, PageHeader } from "@/components/ui";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "What I Do",
  description: services.intro,
};

export default function WhatIDoPage() {
  return (
    <>
      <PageHeader
        kicker="What I do"
        titleLines={["Strategy in the boardroom.", "Fluency in the codebase."]}
        lede={services.intro}
      />

      <section>
        {services.items.map((s) => (
          <Reveal key={s.no} y={0} amount={0.2}>
            <div className="group border-b border-[var(--border)] transition-colors hover:bg-[var(--surface)]">
              <Container className="grid gap-6 py-14 md:grid-cols-[120px_1fr_260px] md:gap-10 md:py-20">
                <div className="font-[family-name:var(--font-plex-mono)] text-[13px] text-[var(--accent)]">
                  {s.no}
                </div>

                <div className="max-w-[52ch]">
                  <h2 className="display text-[1.9rem] leading-[1.05] text-[var(--text)] transition-colors group-hover:text-[var(--accent)] md:text-[2.4rem]">
                    {s.title}
                  </h2>
                  <p className="mt-5 text-[16px] leading-relaxed text-[var(--text-body)]">
                    {s.body}
                  </p>
                </div>

                <div className="flex flex-wrap content-start gap-2 md:justify-end">
                  {s.stack.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center rounded-full border border-[var(--border)] px-3 py-1 font-[family-name:var(--font-plex-mono)] text-[11px] tracking-[0.04em] text-[var(--text-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Container>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-8 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] p-10 md:flex-row md:items-center md:p-14">
              <p className="display max-w-[16ch] text-[1.8rem] leading-[1.1] text-[var(--text)] md:text-[2.2rem]">
                Have a project in mind?
              </p>
              <Link
                href="/contact"
                className="group inline-flex flex-none items-center gap-2 rounded-[var(--radius-xs)] bg-[var(--accent)] px-7 py-4 font-[family-name:var(--font-plex-mono)] text-[13px] font-semibold uppercase tracking-[0.04em] text-[var(--accent-ink)]"
              >
                Get in touch
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
