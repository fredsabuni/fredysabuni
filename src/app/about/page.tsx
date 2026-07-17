import type { Metadata } from "next";
import Image from "next/image";
import { about } from "@/lib/content";
import { Container, Kicker } from "@/components/ui";
import { MaskText, Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "About",
  description: about.headline,
};

export default function AboutPage() {
  return (
    <>
      <header className="border-b border-[var(--border)] py-16 md:py-24">
        <Container className="grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
          {/* left — the intro */}
          <div>
            <Reveal y={14}>
              <Kicker>About</Kicker>
            </Reveal>
            <MaskText
              as="h1"
              className="display display-xl mt-6 max-w-[16ch] text-[var(--text)]"
              lines={["From Arusha to Shanxi", "and back."]}
              delay={0.05}
            />
            <Reveal delay={0.25} className="mt-8 max-w-[52ch] text-[17px] leading-relaxed text-[var(--text-body)]">
              A builder&apos;s journey across three industries and two continents —
              told the way it happened.
            </Reveal>
          </div>

          {/* right — the portrait */}
          <Reveal delay={0.15} className="relative">
            {/* accent glow bleeding out from behind the frame */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-6 opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle at 50% 40%, var(--accent) 0%, transparent 68%)",
              }}
            />
            <div className="relative overflow-hidden rounded-[var(--radius-xs)] border border-[var(--border-strong)] bg-[var(--bg-elevated)]">
              <Image
                src="/images/fredysabuni.png"
                alt="Illustrated portrait of Fredy Sabuni — coffee in hand, laptop and messenger bag, surrounded by code and idea speech bubbles"
                width={1536}
                height={1024}
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                className="h-auto w-full"
              />
            </div>
          </Reveal>
        </Container>
      </header>

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-[220px_1fr] md:gap-16">
          {/* sticky meta rail */}
          <aside className="md:sticky md:top-28 md:h-fit">
            <Reveal>
              <dl className="flex flex-col gap-6">
                <MetaItem label="Based in" value="Dar es Salaam, Tanzania" />
                <MetaItem label="Working" value="Anywhere the problem is interesting" />
                <MetaItem label="Languages" value="English · Swahili · Chinese" />
                <MetaItem label="Ethos" value="Just do it." accent />
              </dl>
            </Reveal>
          </aside>

          {/* prose */}
          <div className="max-w-[68ch]">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.04} className="mb-7">
                <p
                  className={
                    i === 0
                      ? "text-[19px] leading-[1.7] text-[var(--text)] md:text-[21px]"
                      : "text-[17px] leading-[1.75] text-[var(--text-body)]"
                  }
                >
                  {p}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.1} className="mt-6">
              <blockquote className="border-l-2 border-[var(--accent)] pl-6">
                <p className="display text-[1.6rem] leading-[1.15] text-[var(--text)] md:text-[2rem]">
                  {about.pullquote}
                </p>
              </blockquote>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

function MetaItem({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div>
      <dt className="mono-label mb-1.5">{label}</dt>
      <dd
        className="text-[14px] leading-snug"
        style={{ color: accent ? "var(--accent)" : "var(--text-body)" }}
      >
        {value}
      </dd>
    </div>
  );
}
