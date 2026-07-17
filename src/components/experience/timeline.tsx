"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { experience } from "@/lib/content";
import { Container, Tag } from "@/components/ui";
import { EASE, Reveal } from "@/components/motion";

/**
 * Vertical timeline. A spine runs down the left; a spring-driven accent
 * fill tracks scroll progress through the list, and each node pops as it
 * enters view — the "story" the roles tell, made literal.
 */
export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.6"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.6 });

  return (
    <Container>
      <div ref={ref} className="relative py-6">
        {/* spine track */}
        <div className="absolute bottom-0 left-[7px] top-2 w-px bg-[var(--border)] md:left-[calc(180px+7px)]" />
        {/* spine fill */}
        <motion.div
          className="absolute left-[7px] top-2 w-px origin-top bg-[var(--accent)] md:left-[calc(180px+7px)]"
          style={{ scaleY: fill, height: "calc(100% - 8px)" }}
        />

        <ol className="flex flex-col">
          {experience.roles.map((r, i) => (
            <li key={`${r.org}-${i}`} className="relative">
              <div className="grid gap-4 pb-14 pl-9 md:grid-cols-[180px_1fr] md:gap-10 md:pl-0">
                {/* node + org meta */}
                <div className="md:pr-10 md:text-right">
                  <TimelineNode index={i} />
                  <Reveal y={16}>
                    <div className="md:mt-0">
                      <Tag>{r.tag}</Tag>
                    </div>
                  </Reveal>
                </div>

                {/* content */}
                <Reveal y={24} delay={0.05} className="md:pl-10">
                  <h3 className="display text-[1.5rem] leading-[1.05] text-[var(--text)] md:text-[1.75rem]">
                    {r.role}
                  </h3>
                  <div className="mt-1.5 font-[family-name:var(--font-plex-mono)] text-[13px] text-[var(--accent)]">
                    {r.org}
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-plex-mono)] text-[12px] tracking-[0.03em] text-[var(--text-dim)]">
                    {r.meta}
                  </div>
                  <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-[var(--text-body)]">
                    {r.body}
                  </p>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Container>
  );
}

function TimelineNode({ index }: { index: number }) {
  return (
    <motion.span
      className="absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] md:left-[180px]"
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.5, ease: EASE, delay: 0.05 }}
    >
      <span className="h-[5px] w-[5px] rounded-full bg-[var(--accent)]" />
      <span className="sr-only">Role {index + 1}</span>
    </motion.span>
  );
}
