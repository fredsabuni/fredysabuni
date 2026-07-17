"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  questions,
  composeBlueprint,
  type Answers,
  type Blueprint,
} from "@/lib/path";
import { Container, Kicker } from "@/components/ui";
import { EASE, MaskText, Reveal } from "@/components/motion";

type Phase = "idle" | "asking" | "building" | "result";

/**
 * Interactive "Build your path". The visitor answers four branching questions;
 * the six-step process then re-composes into a route tailored to their project,
 * matched to real experience — every set of answers yields a different path.
 */
export function PathBuilder() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0); // question index
  const [answers, setAnswers] = useState<Answers>({});
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
  const reduce = useReducedMotion();

  const q = questions[step];

  function choose(optionId: string) {
    const next: Answers = { ...answers, [q.id]: optionId };
    setAnswers(next);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // All four answered — compose and run the build sequence.
      const bp = composeBlueprint(next as Required<Answers>);
      setBlueprint(bp);
      setPhase("building");
    }
  }

  function back() {
    if (step === 0) {
      setPhase("idle");
      return;
    }
    setStep(step - 1);
  }

  // From the result: jump back to the last question so they can change it.
  // (On the final question we go straight to "building" without advancing step,
  // so it already points at the last question — we only need to re-open it.)
  function editLast() {
    setStep(questions.length - 1);
    setPhase("asking");
  }

  function restart() {
    setAnswers({});
    setStep(0);
    setBlueprint(null);
    setPhase("idle");
  }

  function begin() {
    setAnswers({});
    setStep(0);
    setPhase("asking");
  }

  return (
    <section id="path" className="border-b border-[var(--border)] py-20 md:py-28">
      <Container>
        <Reveal y={14}>
          <Kicker>Build your path</Kicker>
        </Reveal>
        <MaskText
          as="h2"
          className="display display-lg mt-6 max-w-[26ch] text-[var(--text)]"
          lines={["Tell me about your project.", "I'll show you the path I'd take."]}
          delay={0.05}
        />
        <Reveal delay={0.2} className="mt-6 max-w-[58ch] text-[16px] leading-relaxed text-[var(--text-body)]">
          Answer four quick questions about what you are building, and I will draw the exact
          route I would take — the steps, the focus, and the experience I would bring. Every
          answer changes it.
        </Reveal>

        <div className="relative mt-12 overflow-hidden rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--bg-elevated)]">
          {/* progress bar */}
          <ProgressBar
            phase={phase}
            step={step}
            total={questions.length}
          />

          <div className="relative min-h-[440px] p-7 md:min-h-[480px] md:p-12">
            <AnimatePresence mode="wait">
              {phase === "idle" && <IdleCard key="idle" onBegin={begin} />}
              {phase === "asking" && (
                <QuestionCard
                  key={`q-${step}`}
                  index={step}
                  total={questions.length}
                  prompt={q.prompt}
                  options={q.options}
                  selected={answers[q.id]}
                  onChoose={choose}
                  onBack={back}
                />
              )}
              {phase === "building" && blueprint && (
                <BuildingCard
                  key="building"
                  lines={blueprint.buildLines}
                  reduce={!!reduce}
                  onDone={() => setPhase("result")}
                />
              )}
              {phase === "result" && blueprint && (
                <ResultCard key="result" bp={blueprint} onRestart={restart} onBack={editLast} />
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- progress ---------- */
function ProgressBar({ phase, step, total }: { phase: Phase; step: number; total: number }) {
  const pct =
    phase === "idle" ? 0 : phase === "result" ? 1 : phase === "building" ? 1 : (step + 1) / total;
  return (
    <div className="h-[3px] w-full bg-[var(--border)]">
      <motion.div
        className="h-full bg-[var(--accent)]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: pct }}
        style={{ transformOrigin: "left" }}
        transition={{ duration: 0.6, ease: EASE }}
      />
    </div>
  );
}

/* ---------- idle ---------- */
function IdleCard({ onBegin }: { onBegin: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="flex min-h-[380px] flex-col items-start justify-center md:min-h-[400px]"
    >
      <span className="mono-label text-[var(--text-dim)]">Interactive · 4 questions · ~30 seconds</span>
      <h3 className="display mt-5 max-w-[16ch] text-[2rem] leading-[1.02] text-[var(--text)] md:text-[2.8rem]">
        Show me your project.
        <br />
        <span className="text-[var(--accent)]">I will show you the path.</span>
      </h3>
      <p className="mt-5 max-w-[48ch] text-[15px] leading-relaxed text-[var(--text-body)]">
        No two builds are the same, so no two answers are either. Four quick choices and the
        process below rebuilds itself around what you actually need.
      </p>
      <button
        onClick={onBegin}
        className="group mt-9 inline-flex items-center gap-3 rounded-[var(--radius-xs)] bg-[var(--accent)] px-8 py-4 font-[family-name:var(--font-plex-mono)] text-[13px] font-bold uppercase tracking-[0.04em] text-[var(--accent-ink)] transition-transform hover:scale-[1.02]"
      >
        Begin
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </button>
    </motion.div>
  );
}

/* ---------- question ---------- */
function QuestionCard({
  index,
  total,
  prompt,
  options,
  selected,
  onChoose,
  onBack,
}: {
  index: number;
  total: number;
  prompt: string;
  options: { id: string; label: string; hint: string }[];
  selected?: string;
  onChoose: (id: string) => void;
  onBack: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="flex min-h-[380px] flex-col"
    >
      <div className="flex items-center gap-3">
        <span className="font-[family-name:var(--font-plex-mono)] text-[13px] text-[var(--accent)]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="mono-label text-[var(--text-dim)]">/ {String(total).padStart(2, "0")}</span>
      </div>

      <h3 className="display mt-4 max-w-[18ch] text-[1.7rem] leading-[1.05] text-[var(--text)] md:text-[2.2rem]">
        {prompt}
      </h3>

      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {options.map((o, i) => {
          const active = selected === o.id;
          return (
            <motion.button
              key={o.id}
              onClick={() => onChoose(o.id)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.06 + i * 0.05 }}
              className={`group relative flex flex-col items-start gap-1 rounded-[var(--radius-xs)] border p-4 text-left transition-all duration-200 md:p-5 ${
                active
                  ? "border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)]"
                  : "border-[var(--border)] bg-[var(--surface)] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
              }`}
            >
              <span className="flex w-full items-center justify-between gap-3">
                <span className="text-[15px] font-medium leading-snug text-[var(--text)]">
                  {o.label}
                </span>
                <span className="mt-0.5 flex-none text-[var(--accent)] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100">
                  →
                </span>
              </span>
              <span className="font-[family-name:var(--font-plex-mono)] text-[11px] text-[var(--text-dim)]">
                {o.hint}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-auto pt-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 font-[family-name:var(--font-plex-mono)] text-[12px] uppercase tracking-[0.05em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
        >
          <span>←</span> Back
        </button>
      </div>
    </motion.div>
  );
}

/* ---------- building sequence ---------- */
function BuildingCard({
  lines,
  reduce,
  onDone,
}: {
  lines: string[];
  reduce: boolean;
  onDone: () => void;
}) {
  const [shown, setShown] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    if (reduce) {
      const t = setTimeout(() => doneRef.current(), 250);
      return () => clearTimeout(t);
    }
    const perLine = 480;
    const timers = lines.map((_, i) =>
      setTimeout(() => setShown(i + 1), 200 + i * perLine),
    );
    const finish = setTimeout(() => doneRef.current(), 300 + lines.length * perLine);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(finish);
    };
  }, [lines, reduce]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="flex min-h-[380px] flex-col justify-center"
      aria-live="polite"
    >
      <span className="mono-label text-[var(--accent)]">Compiling your path</span>
      <div className="mt-8 flex flex-col gap-3 font-[family-name:var(--font-plex-mono)] text-[14px] md:text-[15px]">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={i < shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="flex items-center gap-3"
          >
            <span className="text-[var(--accent)]">
              {i < shown - 1 ? "✓" : i === shown - 1 ? "▸" : "·"}
            </span>
            <span className={i < shown - 1 ? "text-[var(--text-muted)]" : "text-[var(--text)]"}>
              {line}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ---------- result ---------- */
function ResultCard({
  bp,
  onRestart,
  onBack,
}: {
  bp: Blueprint;
  onRestart: () => void;
  onBack: () => void;
}) {
  // Hand the brief to the contact form so the CTA lands pre-filled.
  useEffect(() => {
    try {
      localStorage.setItem("fs-brief", bp.brief);
    } catch {
      /* storage blocked — CTA still works, just not pre-filled */
    }
  }, [bp.brief]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mono-label text-[var(--accent)]"
      >
        Your path
      </motion.span>
      <motion.h3
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.5, ease: EASE }}
        className="display mt-4 max-w-[20ch] text-[1.7rem] leading-[1.05] text-[var(--text)] md:text-[2.3rem]"
      >
        {bp.title}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.24 }}
        className="mt-5 max-w-[62ch] text-[15px] leading-relaxed text-[var(--text-body)]"
      >
        {bp.lead}
      </motion.p>

      {/* the route */}
      <div className="relative mt-10">
        <div className="absolute bottom-3 left-[15px] top-3 w-px bg-[var(--border)]" />
        <motion.div
          className="absolute left-[15px] w-px origin-top bg-[var(--accent)]"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.3, duration: 0.9, ease: EASE }}
          style={{
            top: `${routeTop(bp)}%`,
            height: `${routeHeight(bp)}%`,
          }}
        />
        <ol className="flex flex-col gap-1">
          {bp.steps.map((s, i) => (
            <PathStep key={s.no} step={s} delay={0.34 + i * 0.08} />
          ))}
        </ol>
      </div>

      {/* proof + recommendation */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5, ease: EASE }}
        className="mt-10 grid gap-4 md:grid-cols-2"
      >
        <div className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] p-6">
          <span className="mono-label text-[var(--text-dim)]">Who is doing this before</span>
          <div className="mt-3 flex items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] px-3 py-1 font-[family-name:var(--font-plex-mono)] text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {bp.proof.tag}
            </span>
          </div>
          <h4 className="display mt-4 text-[1.3rem] text-[var(--text)]">{bp.proof.name}</h4>
          <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-body)]">{bp.proof.note}</p>
        </div>

        <div className="flex flex-col rounded-[var(--radius-xs)] border border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] p-6">
          <span className="mono-label text-[var(--accent)]">My recommendation</span>
          <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[var(--text)]">{bp.verdict}</p>
          <Link
            href="/contact"
            className="group mt-5 inline-flex w-fit items-center gap-2 rounded-[var(--radius-xs)] bg-[var(--accent)] px-6 py-3 font-[family-name:var(--font-plex-mono)] text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--accent-ink)]"
          >
            Take this to Fredy
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 flex items-center gap-6"
      >
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-2 font-[family-name:var(--font-plex-mono)] text-[12px] uppercase tracking-[0.05em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
        >
          ↻ Start over
        </button>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 font-[family-name:var(--font-plex-mono)] text-[12px] uppercase tracking-[0.05em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
        >
          ← Change last answer
        </button>
      </motion.div>
    </motion.div>
  );
}

function PathStep({ step, delay }: { step: Blueprint["steps"][number]; delay: number }) {
  const muted = step.state === "done";
  const focus = step.state === "focus";
  return (
    <motion.li
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5, ease: EASE }}
      className="relative grid grid-cols-[32px_1fr] gap-4 py-2.5"
    >
      <span
        className={`relative z-10 grid h-8 w-8 place-items-center rounded-full border-2 font-[family-name:var(--font-plex-mono)] text-[11px] font-semibold ${
          focus
            ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
            : muted
              ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-dim)]"
              : "border-[var(--accent)] bg-[var(--bg-elevated)] text-[var(--accent)]"
        }`}
      >
        {muted ? "✓" : step.no}
        {focus && (
          <span className="absolute inset-0 animate-ping rounded-full bg-[var(--accent)] opacity-30" />
        )}
      </span>

      <div className="pt-0.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <h4
            className={`display text-[1.05rem] leading-none ${
              muted ? "text-[var(--text-dim)]" : "text-[var(--text)]"
            }`}
          >
            {step.title}
          </h4>
          {(step.isEntry || focus) && (
            <span className="inline-flex items-center rounded-full bg-[var(--accent)] px-2 py-0.5 font-[family-name:var(--font-plex-mono)] text-[9px] font-bold uppercase tracking-[0.08em] text-[var(--accent-ink)]">
              {step.isEntry && focus ? "Start here · focus" : step.isEntry ? "Start here" : "Focus"}
            </span>
          )}
          {muted && (
            <span className="font-[family-name:var(--font-plex-mono)] text-[10px] uppercase tracking-[0.06em] text-[var(--text-dim)]">
              behind you
            </span>
          )}
        </div>
        {step.note && (
          <p
            className={`mt-2 max-w-[60ch] text-[13.5px] leading-relaxed ${
              focus ? "text-[var(--text-body)]" : "text-[var(--text-muted)]"
            }`}
          >
            {step.note}
          </p>
        )}
      </div>
    </motion.li>
  );
}

/* The accent route covers from the entry step to the last step. Each of the 6
   rows is ~1/6 of the list height; center the line on the node rows. */
function routeTop(bp: Blueprint) {
  return (bp.entry / bp.steps.length) * 100 + 3;
}
function routeHeight(bp: Blueprint) {
  return ((bp.steps.length - bp.entry) / bp.steps.length) * 100 - 6;
}
