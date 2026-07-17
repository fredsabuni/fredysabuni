"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import {
  Children,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type ElementType,
} from "react";

/* Shared curve — the reference's expo-out, expressed for motion springs/tweens. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/* ============================================================
   Reveal — fade + rise on scroll into view. The workhorse.
   ============================================================ */
export function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 28,
  className,
  once = true,
  amount = 0.3,
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
  amount?: number;
}) {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </MotionTag>
  );
}

/* ============================================================
   Stagger — parent that cascades its Reveal children.
   ============================================================ */
const containerV: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const itemV: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

export function Stagger({
  children,
  className,
  amount = 0.25,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;
  return (
    <MotionTag className={className} variants={itemV}>
      {children}
    </MotionTag>
  );
}

/* ============================================================
   MaskText — headline lines rise out from behind a clip edge.
   Splits on the caller's line breaks; each line gets its own
   overflow-hidden frame so the reveal reads as physical.
   ============================================================ */
export function MaskText({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.08,
  as = "h1",
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  as?: ElementType;
}) {
  // Observe the *unclipped* heading, not the translated lines. Each line sits
  // 110% down inside an overflow:hidden frame, so its own intersection ratio is
  // ~0 — gating whileInView on the line itself deadlocks (it can never reach a
  // threshold while it's clipped out of view). So we watch the outer tag and
  // cascade the reveal down through motion variants.
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.h1;
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const lineV: Variants = {
    hidden: { y: "110%" },
    show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
  };
  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
    >
      {lines.map((line, i) => (
        <span
          key={i}
          style={{ display: "block", overflow: "hidden", paddingBottom: "0.04em" }}
        >
          <motion.span
            style={{ display: "block", willChange: "transform" }}
            className={lineClassName}
            variants={lineV}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/* ============================================================
   Counter — counts 0 → target when scrolled into view.
   ============================================================ */
export function Counter({
  target,
  suffix = "",
  display,
  duration = 1.6,
  className,
}: {
  target: number;
  suffix?: string;
  display?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || display) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(target);
      return;
    }
    let raf = 0;
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / (duration * 1000), 1);
      // expo-out for the count itself — fast then settling
      const eased = 1 - Math.pow(2, -10 * p);
      setValue(Math.round((p >= 1 ? 1 : eased) * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration, display]);

  return (
    <span ref={ref} className={className}>
      {display ?? value}
      {suffix}
    </span>
  );
}

/* ============================================================
   Magnetic — element drifts toward the cursor, springs back.
   Used on the primary CTAs. Disabled on touch / reduced motion.
   ============================================================ */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }
  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy, display: "inline-block" }}
      className={className}
    >
      {children}
    </motion.span>
  );
}

/* ============================================================
   Parallax — translate a layer against scroll for depth.
   ============================================================ */
export function Parallax({
  children,
  offset = 60,
  className,
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);
  const y = useTransform(progress, [0, 1], [offset, -offset]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = 1 - (r.top + r.height / 2) / (vh + r.height / 2);
      progress.set(Math.max(0, Math.min(1, p)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [progress]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/* Helper to count children (used by list animations). */
export function childCount(children: ReactNode) {
  return Children.count(children);
}
