"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { process } from "@/lib/content";
import { Container, Kicker } from "@/components/ui";
import { EASE, MaskText, Reveal } from "@/components/motion";

/**
 * Process stepper. A spine draws down as you scroll and each numbered badge
 * pops in on entry — the same expo motion vocabulary as the experience
 * timeline, but a tighter, self-contained rhythm for the method itself.
 */
export function ProcessFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.7"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.6 });

  return (
    <section className="border-b border-[var(--border)] py-20 md:py-28">
      <Container>
        <Reveal y={14}>
          <Kicker>{process.kicker}</Kicker>
        </Reveal>
        <MaskText
          as="h2"
          className="display display-lg mt-6 max-w-[22ch] text-[var(--text)]"
          lines={[...process.title]}
          delay={0.05}
        />
        <Reveal delay={0.2} className="mt-6 max-w-[60ch] text-[16px] leading-relaxed text-[var(--text-body)]">
          {process.intro}
        </Reveal>

        <div ref={ref} className="relative mt-14">
          {/* spine track + scroll fill */}
          <div className="absolute bottom-6 left-[19px] top-6 w-px bg-[var(--border)] md:left-[23px]" />
          <motion.div
            className="absolute left-[19px] top-6 w-px origin-top bg-[var(--accent)] md:left-[23px]"
            style={{ scaleY: fill, height: "calc(100% - 48px)" }}
          />

          <ol className="flex flex-col">
            {process.steps.map((s) => (
              <li
                key={s.no}
                className="relative grid grid-cols-[40px_1fr] gap-5 pb-12 last:pb-0 md:grid-cols-[48px_1fr] md:gap-8"
              >
                <motion.div
                  className="relative z-10 grid h-10 w-10 place-items-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] font-[family-name:var(--font-plex-mono)] text-[12px] font-semibold text-[var(--accent)] md:h-12 md:w-12 md:text-[13px]"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  {s.no}
                </motion.div>

                <Reveal y={22} delay={0.05} className="pt-1.5 md:pt-2.5">
                  <h3 className="display text-[1.35rem] leading-[1.05] text-[var(--text)] md:text-[1.6rem]">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[var(--text-body)]">
                    {s.body}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
