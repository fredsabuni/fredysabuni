"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { about, howIWork, projects, services } from "@/lib/content";
import { Container, Kicker, Tag, StatusDot } from "@/components/ui";
import { MaskText, Reveal, Stagger, StaggerItem } from "@/components/motion";

/* ---------- About teaser: the one-line ethos + a link deeper ---------- */
export function AboutTeaser() {
  return (
    <section className="border-b border-[var(--border)] py-20 md:py-28">
      <Container>
        <Reveal y={14}>
          <Kicker>The short version</Kicker>
        </Reveal>
        <MaskText
          as="p"
          className="display display-lg mt-8 max-w-[24ch] leading-[1.05] text-[var(--text)]"
          lines={["From Arusha to Shanxi", "and back — a builder's journey."]}
        />
        <Reveal
          delay={0.2}
          className="mt-8 max-w-[64ch] text-[17px] leading-relaxed text-[var(--text-body)]"
        >
          {about.paragraphs[0]}
        </Reveal>
        <Reveal delay={0.28} className="mt-8">
          <ArrowLink href="/about">Read the full story</ArrowLink>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- How I Work: four principles, staggered ---------- */
export function HowIWork() {
  return (
    <section className="border-b border-[var(--border)] py-20 md:py-28">
      <Container>
        <Reveal y={14}>
          <Kicker>How I work</Kicker>
        </Reveal>
        <Stagger className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
          {howIWork.map((p, i) => (
            <StaggerItem
              key={p.title}
              className="group relative bg-[var(--bg)] p-8 transition-colors hover:bg-[var(--surface)] md:p-10"
            >
              <span className="font-[family-name:var(--font-plex-mono)] text-[12px] text-[var(--text-dim)]">
                0{i + 1}
              </span>
              <h3 className="display mt-5 text-[1.4rem] text-[var(--text)]">{p.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-body)]">{p.body}</p>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--accent)] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/* ---------- Featured work: the two live ventures ---------- */
export function FeaturedWork() {
  const featured = projects.groups[0].items; // Ventures
  return (
    <section className="border-b border-[var(--border)] py-20 md:py-28">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <div>
            <Reveal y={14}>
              <Kicker>Selected work</Kicker>
            </Reveal>
            <MaskText
              as="h2"
              className="display display-lg mt-6 text-[var(--text)]"
              lines={["What I am building now."]}
            />
          </div>
          <Reveal delay={0.1} className="hidden shrink-0 md:block">
            <ArrowLink href="/projects">All projects</ArrowLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} y={30}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] md:p-10"
              >
                <div className="flex items-center justify-between">
                  <Tag>{p.tag}</Tag>
                  {p.status && <StatusDot label={p.status} />}
                </div>
                <h3 className="display mt-8 text-[2rem] text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                  {p.name}
                </h3>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-[var(--text-body)]">
                  {p.body}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 font-[family-name:var(--font-plex-mono)] text-[12px] uppercase tracking-[0.05em] text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]">
                  Visit
                  <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 md:hidden">
          <ArrowLink href="/projects">All projects</ArrowLink>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- Services preview: four disciplines as a marquee-free grid ---------- */
export function ServicesPreview() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <Reveal y={14}>
          <Kicker>What I do</Kicker>
        </Reveal>
        <MaskText
          as="h2"
          className="display display-lg mt-6 max-w-[22ch] text-[var(--text)]"
          lines={["Strategy in the boardroom.", "Fluency in the codebase."]}
        />
        <Stagger className="mt-12 grid gap-px overflow-hidden border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
          {services.items.map((s) => (
            <StaggerItem key={s.no} className="bg-[var(--bg)] p-8 md:p-10">
              <div className="flex items-baseline gap-4">
                <span className="font-[family-name:var(--font-plex-mono)] text-[13px] text-[var(--accent)]">
                  {s.no}
                </span>
                <h3 className="font-[family-name:var(--font-archivo)] text-[1.15rem] font-bold text-[var(--text)]">
                  {s.title}
                </h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2 pl-9">
                {s.stack.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="font-[family-name:var(--font-plex-mono)] text-[11px] text-[var(--text-muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal delay={0.1} className="mt-10">
          <ArrowLink href="/what-i-do">See how I can help</ArrowLink>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- shared arrow link ---------- */
export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 font-[family-name:var(--font-plex-mono)] text-[13px] font-medium uppercase tracking-[0.04em] text-[var(--text)]"
    >
      <motion.span
        className="inline-block h-[1px] bg-[var(--accent)]"
        initial={{ width: 16 }}
        whileHover={{ width: 28 }}
      />
      <span className="transition-colors group-hover:text-[var(--accent)]">{children}</span>
      <span className="text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
