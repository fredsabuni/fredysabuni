/**
 * "Build your path" — an interactive, branching engine.
 *
 * The visitor answers four questions about their project; composeBlueprint()
 * turns those answers into a bespoke route through Fredy's process, matched to
 * his real experience. Every function here is pure and deterministic (no dates,
 * no randomness) so the same answers always yield the same path.
 */

import { process } from "./content";

export type QuestionId = "industry" | "stage" | "priority" | "need";
export type Answers = Partial<Record<QuestionId, string>>;

export type Option = { id: string; label: string; hint: string };
export type Question = { id: QuestionId; prompt: string; options: Option[] };

export const questions: Question[] = [
  {
    id: "industry",
    prompt: "What are you building?",
    options: [
      { id: "fintech", label: "A fintech or payments product", hint: "Banking, wallets, lending, merchant tools" },
      { id: "realestate", label: "Something in real estate or construction", hint: "Property, procurement, proptech" },
      { id: "careerhr", label: "A career, talent, or HR platform", hint: "Hiring, matching, workforce development" },
      { id: "health", label: "A digital health or field tool", hint: "Frontline, offline-first, high-stakes" },
      { id: "ai", label: "An AI product or feature", hint: "Models, automation, recommendation" },
      { id: "other", label: "Something else entirely", hint: "Tell me in your own words later" },
    ],
  },
  {
    id: "stage",
    prompt: "Where are you right now?",
    options: [
      { id: "idea", label: "It is still an idea in my head", hint: "Nothing written down yet" },
      { id: "spec", label: "I have written requirements", hint: "A brief, a deck, or a spec" },
      { id: "mvp", label: "I have an MVP that needs to grow", hint: "Live, but early" },
      { id: "rescue", label: "I have a build that is in trouble", hint: "Stalled, messy, or off track" },
    ],
  },
  {
    id: "priority",
    prompt: "What matters most on this build?",
    options: [
      { id: "speed", label: "Getting to market fast", hint: "Value in users' hands, quickly" },
      { id: "markets", label: "Scaling across regions", hint: "Many markets, many rules" },
      { id: "reliability", label: "Reliability in tough conditions", hint: "Offline, low-bandwidth, field use" },
      { id: "ai", label: "Using AI where it truly helps", hint: "Not AI as decoration" },
      { id: "compliance", label: "Regulation and trust", hint: "Money, health, or sensitive data" },
    ],
  },
  {
    id: "need",
    prompt: "What do you need from me?",
    options: [
      { id: "strategy", label: "Strategy and direction", hint: "Point the build the right way" },
      { id: "build", label: "Hands-on product and build", hint: "I write code and lead delivery" },
      { id: "lead", label: "Fractional product leadership", hint: "Run it end to end with your team" },
      { id: "diligence", label: "A technical second opinion", hint: "Due diligence you can trust" },
    ],
  },
];

/* ---------- lookup tables ---------- */

const industryData: Record<
  string,
  { label: string; entryNote: string; proof: { tag: string; name: string; note: string } }
> = {
  fintech: {
    label: "fintech product",
    entryNote:
      "For fintech I start with the money flow and the user opening their first account — the trust, not just the transaction.",
    proof: {
      tag: "Fintech · 5 markets",
      name: "SPENN / SpennX",
      note: "I led mobile banking across Tanzania, Rwanda, Zambia, Nigeria and Uganda. I have shipped in exactly these conditions.",
    },
  },
  realestate: {
    label: "real estate or construction product",
    entryNote:
      "Construction and property run on relationships and paper. I start by finding where software can replace guesswork with transparency.",
    proof: {
      tag: "AI · Construction",
      name: "CityBuild",
      note: "CityBuild is my own venture reinventing construction procurement with AI. I am living this exact problem right now.",
    },
  },
  careerhr: {
    label: "career and talent platform",
    entryNote:
      "Talent products live or die on matching the right person to the right opportunity. I start with what a good match actually means to you.",
    proof: {
      tag: "AI · Workforce",
      name: "Niajiri × CRDB Bank",
      note: "I built an AI career-pathing platform for CRDB Bank with the Niajiri team, plus Niajiri Match and an open-source CV builder.",
    },
  },
  health: {
    label: "digital health tool",
    entryNote:
      "In health the stakes are real and the network is not. I start by designing for the field — offline, low-resource, worst-case first.",
    proof: {
      tag: "Digital Health",
      name: "PATH · CHW modules",
      note: "I built offline-first Community Health Worker modules with PATH, for conditions where software failure is not an option.",
    },
  },
  ai: {
    label: "AI product",
    entryNote:
      "With AI I start by finding the one metric it must move. If it cannot beat that number, it does not ship.",
    proof: {
      tag: "AI · Published research",
      name: "Deep-learning research",
      note: "I hold a Master's with two published papers in medical-imaging AI, and I have shipped AI in production. I refuse to use it as decoration.",
    },
  },
  other: {
    label: "product",
    entryNote:
      "Whatever the domain, I start the same way: understand the problem and the people it affects before anyone talks about features.",
    proof: {
      tag: "CTO · Founder · Engineer",
      name: "Full-stack range",
      note: "I have been the intern, the engineer, the architect, the CTO and the founder. There is no layer of a product I cannot reason about.",
    },
  },
};

const stageData: Record<string, { label: string; entry: number; note: string }> = {
  // entry = index into the 6-step process where their path begins
  idea: {
    label: "an idea",
    entry: 0,
    note: "You are at the very start — so we walk the whole path, from discovery to a shipped MVP.",
  },
  spec: {
    label: "written requirements",
    entry: 2,
    note: "You have done the thinking — so we pressure-test the definition of done and move fast into design and build.",
  },
  mvp: {
    label: "a live MVP",
    entry: 4,
    note: "You are already live — so we jump into building the next blocks and hardening what you have.",
  },
  rescue: {
    label: "a build in trouble",
    entry: 2,
    note: "First we reset what 'done' means and stabilise from there — a clear target beats a heroic sprint.",
  },
};

const priorityData: Record<string, { label: string; focus: number; note: string }> = {
  // focus = index of the step to spotlight for this priority
  speed: {
    label: "speed to market",
    focus: 4,
    note: "We chase the smallest MVP that delivers real value, and cut everything that does not earn its place.",
  },
  markets: {
    label: "scaling across regions",
    focus: 3,
    note: "We design the journey once, then adapt it for each market's devices, networks and regulation.",
  },
  reliability: {
    label: "reliability in the field",
    focus: 5,
    note: "We test for the worst case — offline, low-bandwidth, patchy coverage — because that is where it has to hold.",
  },
  ai: {
    label: "AI that earns its place",
    focus: 2,
    note: "We tie the AI to one measurable outcome up front. If it cannot beat that number, it does not ship.",
  },
  compliance: {
    label: "regulation and trust",
    focus: 2,
    note: "We bake regulation and trust into the definition of done, rather than bolting them on at the end.",
  },
};

const needData: Record<string, { label: string; verdict: string }> = {
  strategy: {
    label: "strategy and direction",
    verdict: "A focused strategy engagement to point the build the right way before you commit budget.",
  },
  build: {
    label: "hands-on product and build",
    verdict: "Hands-on delivery — I write the code and lead the build alongside your team.",
  },
  lead: {
    label: "fractional product leadership",
    verdict: "Fractional product leadership — I run this end to end and hand you a team that can keep going.",
  },
  diligence: {
    label: "a technical second opinion",
    verdict: "A technical due-diligence pass — an honest read on the build, the risk, and what to do next.",
  },
};

/* ---------- blueprint ---------- */

export type StepState = "done" | "active" | "focus";
export type BlueprintStep = {
  no: string;
  title: string;
  body: string;
  state: StepState;
  isEntry: boolean;
  note?: string;
};

export type Blueprint = {
  title: string;
  verdict: string;
  lead: string;
  entry: number;
  focus: number;
  proof: { tag: string; name: string; note: string };
  steps: BlueprintStep[];
  recommendation: string;
  brief: string;
  buildLines: string[];
};

export function composeBlueprint(answers: Required<Answers>): Blueprint {
  const ind = industryData[answers.industry] ?? industryData.other;
  const stg = stageData[answers.stage] ?? stageData.idea;
  const pri = priorityData[answers.priority] ?? priorityData.speed;
  const nd = needData[answers.need] ?? needData.strategy;

  const entry = stg.entry;
  // Never spotlight a step that is already behind them.
  const focus = Math.max(pri.focus, entry);

  const steps: BlueprintStep[] = process.steps.map((s, i) => {
    const isFocus = i === focus;
    const isDone = i < entry;
    let note: string | undefined;
    if (i === entry && i === focus) note = `${ind.entryNote} ${pri.note}`;
    else if (i === entry) note = ind.entryNote;
    else if (isFocus) note = pri.note;
    return {
      no: s.no,
      title: s.title,
      body: s.body,
      state: isFocus ? "focus" : isDone ? "done" : "active",
      isEntry: i === entry,
      note,
    };
  });

  const title = `Here is how I would build your ${ind.label}.`;
  const lead = `${cap(stg.note)} Your focus is ${pri.label}, and the spotlight below marks where I would put my energy first.`;

  const recommendation = `Given a ${ind.label} at the "${stg.label}" stage with ${pri.label} as the priority, my recommendation is: ${nd.verdict}`;

  const brief =
    `From the path builder —\n` +
    `• Building: ${ind.label}\n` +
    `• Stage: ${stg.label}\n` +
    `• Priority: ${pri.label}\n` +
    `• Looking for: ${nd.label}\n\n` +
    `Relevant to my project: ${ind.proof.name}.`;

  const buildLines = [
    `Reading your requirements…`,
    `Matching to ${ind.proof.name}…`,
    `Entering the path at "${process.steps[entry].title}"…`,
    `Spotlighting "${process.steps[focus].title}"…`,
    `Drawing your path.`,
  ];

  return {
    title,
    verdict: nd.verdict,
    lead,
    entry,
    focus,
    proof: ind.proof,
    steps,
    recommendation,
    brief,
    buildLines,
  };
}

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function labelFor(qid: QuestionId, optionId: string): string {
  const q = questions.find((q) => q.id === qid);
  return q?.options.find((o) => o.id === optionId)?.label ?? optionId;
}
