"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { hero } from "@/lib/content";
import { Container } from "@/components/ui";
import { EASE, Magnetic } from "@/components/motion";

/**
 * Hero. Headline lines rise from behind a mask; the accent word and the
 * blinking caret carry the "terminal / builder" note from the reference.
 */
export function Hero() {
  const lenis = useLenis();

  // Jump to the "Build your path" section (last on the page) with Lenis'
  // easing, falling back to native smooth scroll if Lenis isn't ready yet.
  function scrollToPath(e: React.MouseEvent) {
    e.preventDefault();
    const el = document.getElementById("path");
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="relative overflow-hidden">
      {/* accent glow bleeding up from the horizon */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-[0.16] blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 68%)" }}
      />

      <Container className="relative pt-20 pb-14 md:pt-28 md:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mono-label mb-8 flex items-center text-[var(--accent)]"
          style={{ letterSpacing: "0.14em" }}
        >
          {hero.eyebrow}
          <span className="caret" />
        </motion.p>

        <h1 className="display display-hero text-[var(--text)]">
          {hero.lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.05em]">
              <motion.span
                className="block will-change-transform"
                initial={{ y: "108%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.95, ease: EASE, delay: 0.12 + i * 0.09 }}
              >
                {renderLine(line, i)}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-12 flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.42 }}
            className="max-w-[540px] text-[16px] leading-[1.65] text-[var(--text-body)]"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.52 }}
            className="flex flex-none flex-wrap gap-3"
          >
            <Magnetic>
              <a
                href="#path"
                onClick={scrollToPath}
                className="group inline-flex items-center gap-2 rounded-[var(--radius-xs)] bg-[var(--accent)] px-7 py-[15px] font-[family-name:var(--font-plex-mono)] text-[13px] font-bold uppercase tracking-[0.02em] text-[var(--accent-ink)]"
              >
                Build Your Path
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </Magnetic>
            <Magnetic>
              <Link
                href="/projects"
                className="inline-block rounded-[var(--radius-xs)] border border-[var(--border-strong)] px-7 py-[15px] font-[family-name:var(--font-plex-mono)] text-[13px] font-semibold uppercase tracking-[0.02em] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                See My Work
              </Link>
            </Magnetic>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function renderLine(line: string, i: number) {
  if (i === 1) {
    // "that works where" — highlight the accent word
    const [before, , after] = line.split(/(works)/);
    return (
      <>
        {before}
        <span className="text-[var(--accent)]">{hero.accentWord}</span>
        {after}
      </>
    );
  }
  if (i === 2) return <span className="text-[var(--text-dim)]">{line}</span>;
  return line;
}
