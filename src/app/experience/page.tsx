import type { Metadata } from "next";
import { experience } from "@/lib/content";
import { Container, Kicker, PageHeader } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Timeline } from "@/components/experience/timeline";

export const metadata: Metadata = {
  title: "Experience",
  description: experience.headline,
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        kicker="Experience"
        titleLines={["Ten years.", "Three industries.", "One approach: just do it."]}
      />

      <section className="py-14 md:py-20">
        <Timeline />
      </section>

      {/* Research & Publications */}
      <section className="border-t border-[var(--border)] py-16 md:py-24">
        <Container>
          <Reveal y={14}>
            <Kicker>Research & Publications</Kicker>
          </Reveal>
          <Stagger className="mt-10 flex flex-col gap-px overflow-hidden rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--border)]">
            {experience.publications.map((p, i) => (
              <StaggerItem key={i} className="bg-[var(--bg)] p-7 md:p-8">
                <p className="text-[16px] leading-snug text-[var(--text)]">{p.title}</p>
                <p className="mt-2 text-[14px] text-[var(--text-body)]">{p.authors}</p>
                <p className="mt-1 font-[family-name:var(--font-plex-mono)] text-[12px] text-[var(--text-dim)]">
                  {p.venue}
                </p>
                {p.doi && (
                  <a
                    href={`https://doi.org/${p.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-[family-name:var(--font-plex-mono)] text-[12px] text-[var(--accent)] hover:underline"
                  >
                    DOI: {p.doi} ↗
                  </a>
                )}
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Education + Recognition, two columns */}
      <section className="border-t border-[var(--border)] py-16 md:py-24">
        <Container className="grid gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <Reveal y={14}>
              <Kicker>Education</Kicker>
            </Reveal>
            <div className="mt-8 flex flex-col gap-8">
              {experience.education.map((e, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <div className="border-l-2 border-[var(--border-strong)] pl-5">
                    <h3 className="font-[family-name:var(--font-archivo)] text-[17px] font-bold text-[var(--text)]">
                      {e.degree}
                    </h3>
                    <p className="mt-1 text-[14px] text-[var(--text-body)]">{e.school}</p>
                    <p className="mt-0.5 font-[family-name:var(--font-plex-mono)] text-[12px] text-[var(--text-dim)]">
                      {e.period}
                    </p>
                    {e.note && (
                      <p className="mt-2 text-[13px] italic text-[var(--text-muted)]">{e.note}</p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal y={14}>
              <Kicker>Recognition</Kicker>
            </Reveal>
            <div className="mt-8 flex flex-col gap-8">
              {experience.recognition.map((r, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <div className="border-l-2 border-[var(--accent)] pl-5">
                    <h3 className="font-[family-name:var(--font-archivo)] text-[17px] font-bold text-[var(--text)]">
                      {r.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-body)]">
                      {r.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
