import type { Metadata } from "next";
import { projects } from "@/lib/content";
import { Container, Kicker, PageHeader, StatusDot, Tag } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Ventures, health tooling, AI career platforms, and digital products shipped across fintech, health, and workforce development.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        kicker="Projects"
        titleLines={["Things I have", "shipped."]}
        lede="Ventures I am building, tools that run in the field, and platforms carrying real users — grouped by where they live."
      />

      {projects.groups.map((group, gi) => (
        <section
          key={group.name}
          className="border-b border-[var(--border)] py-16 md:py-20"
        >
          <Container>
            <Reveal y={14}>
              <div className="flex items-baseline gap-4">
                <Kicker>{group.name}</Kicker>
                <span className="font-[family-name:var(--font-plex-mono)] text-[12px] text-[var(--text-dim)]">
                  0{gi + 1}
                </span>
              </div>
            </Reveal>

            <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((p) => (
                <StaggerItem key={p.name} className="h-full">
                  <ProjectCard
                    name={p.name}
                    tag={p.tag}
                    status={"status" in p ? (p as { status?: string }).status : undefined}
                    href={"href" in p ? (p as { href?: string }).href : undefined}
                    body={p.body}
                  />
                </StaggerItem>
              ))}
            </Stagger>
          </Container>
        </section>
      ))}
    </>
  );
}

function ProjectCard({
  name,
  tag,
  status,
  href,
  body,
}: {
  name: string;
  tag: string;
  status?: string;
  href?: string;
  body: string;
}) {
  const isLink = Boolean(href);
  const Wrapper = isLink ? "a" : "div";
  const linkProps = isLink
    ? { href, target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper
      {...linkProps}
      className={`group flex h-full flex-col rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-300 ${
        isLink
          ? "hover:-translate-y-1 hover:border-[var(--border-strong)]"
          : ""
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <Tag>{tag}</Tag>
        {status && <StatusDot label={status} />}
      </div>
      <h3
        className={`display mt-6 text-[1.5rem] leading-[1.05] text-[var(--text)] ${
          isLink ? "transition-colors group-hover:text-[var(--accent)]" : ""
        }`}
      >
        {name}
      </h3>
      <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[var(--text-body)]">{body}</p>
      {isLink && (
        <span className="mt-6 inline-flex items-center gap-2 font-[family-name:var(--font-plex-mono)] text-[12px] uppercase tracking-[0.05em] text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]">
          Visit
          <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
        </span>
      )}
    </Wrapper>
  );
}
