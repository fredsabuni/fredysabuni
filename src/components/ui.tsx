import type { ReactNode } from "react";
import { MaskText, Reveal } from "./motion";

/** Consistent horizontal gutter + max width for every page section. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-[1180px] px-6 md:px-10 ${className}`}>{children}</div>
  );
}

/** Mono kicker line with the leading slash motif used site-wide. */
export function Kicker({ children }: { children: ReactNode }) {
  return <p className="mono-label text-[var(--accent)]">/ {children}</p>;
}

/** Standard page header: kicker + masked headline + optional lede. */
export function PageHeader({
  kicker,
  titleLines,
  lede,
}: {
  kicker: string;
  titleLines: ReactNode[];
  lede?: ReactNode;
}) {
  return (
    <header className="border-b border-[var(--border)] py-16 md:py-24">
      <Container>
        <Reveal y={14}>
          <Kicker>{kicker}</Kicker>
        </Reveal>
        <MaskText
          as="h1"
          className="display display-xl mt-6 max-w-[20ch] text-[var(--text)]"
          lines={titleLines}
          delay={0.05}
        />
        {lede && (
          <Reveal delay={0.25} className="mt-8 max-w-[62ch] text-[17px] leading-relaxed text-[var(--text-body)]">
            {lede}
          </Reveal>
        )}
      </Container>
    </header>
  );
}

/** Section index label, e.g. "01 — AI & Machine Learning". */
export function IndexLabel({ no, children }: { no: string; children: ReactNode }) {
  return (
    <span className="font-[family-name:var(--font-plex-mono)] text-[12px] tracking-[0.05em] text-[var(--text-dim)]">
      {no} <span className="text-[var(--text-muted)]">— {children}</span>
    </span>
  );
}

/** Small pill tag used on cards and roles. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] px-3 py-1 font-[family-name:var(--font-plex-mono)] text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
      {children}
    </span>
  );
}

/** Live/status dot + label. */
export function StatusDot({ label }: { label: string }) {
  const live = /live/i.test(label);
  return (
    <span className="inline-flex items-center gap-2 font-[family-name:var(--font-plex-mono)] text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
      <span
        className="relative flex h-1.5 w-1.5"
        aria-hidden
      >
        {live && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-70" />
        )}
        <span
          className="relative inline-flex h-1.5 w-1.5 rounded-full"
          style={{ background: live ? "var(--accent)" : "var(--text-dim)" }}
        />
      </span>
      {label}
    </span>
  );
}
