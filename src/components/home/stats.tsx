"use client";

import { stats } from "@/lib/content";
import { Container } from "@/components/ui";
import { Counter, Stagger, StaggerItem } from "@/components/motion";

export function Stats() {
  return (
    <Container>
      <Stagger className="grid grid-cols-2 border-b border-[var(--border)] md:grid-cols-4">
        {stats.map((s, i) => (
          <StaggerItem
            key={s.label}
            className={`border-[var(--border)] px-6 py-9 md:px-7 md:py-10 ${
              i < 3 ? "md:border-r" : ""
            } ${i % 2 === 0 ? "border-r md:border-r" : ""} ${i < 2 ? "border-b md:border-b-0" : ""}`}
          >
            <Counter
              target={s.target}
              suffix={s.suffix}
              display={"display" in s ? (s as { display?: string }).display : undefined}
              className="font-[family-name:var(--font-archivo)] text-[clamp(2rem,5vw,2.75rem)] font-extrabold text-[var(--accent)]"
            />
            <div className="mono-label mt-2">{s.label}</div>
          </StaggerItem>
        ))}
      </Stagger>
    </Container>
  );
}
