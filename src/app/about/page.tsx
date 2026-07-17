import type { Metadata } from "next";
import { about } from "@/lib/content";
import { Container, PageHeader } from "@/components/ui";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "About",
  description: about.headline,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About"
        titleLines={["From Arusha to Shanxi", "and back."]}
        lede="A builder's journey across three industries and two continents — told the way it happened."
      />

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
