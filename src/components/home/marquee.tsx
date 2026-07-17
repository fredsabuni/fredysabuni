import { marquee } from "@/lib/content";

/**
 * Infinite logo/keyword marquee. Two identical tracks translate -50% so the
 * loop is seamless; the second is aria-hidden. Pauses on hover (see globals).
 */
export function Marquee() {
  const Row = ({ hidden }: { hidden?: boolean }) => (
    <span
      className="flex flex-none items-center gap-8 pr-8 font-[family-name:var(--font-plex-mono)] text-[13px] font-medium tracking-[0.06em] text-[var(--text-muted)]"
      aria-hidden={hidden}
    >
      {marquee.map((item, i) => (
        <span key={i} className="flex items-center gap-8">
          {item}
          <span className="text-[var(--border-strong)]">✦</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="marquee-host overflow-hidden border-y border-[var(--border)] py-4">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
