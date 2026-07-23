import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  ChevronRight,
  Cpu,
  Database,
  Download,
  FlaskConical,
  Gauge,
  Github,
  Globe,
  LineChart,
  Radar,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Waypoints,
  Workflow,
  Wrench,
  Mic,
  ScrollText,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prakash Singh — SDET‑2 at SaaS Labs" },
      {
        name: "description",
        content:
          "SDET‑2 at SaaS Labs specialising in Test Automation, API Testing, and Performance Engineering with Playwright, TypeScript, REST Assured, and JMeter.",
      },
      { property: "og:title", content: "Prakash Singh — SDET‑2 at SaaS Labs" },
      {
        property: "og:description",
        content:
          "Test Automation, API Testing, and Performance Engineering — Playwright, TypeScript, and modern QA tooling.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "var(--gradient-mesh)" }}
      />
      <div className="container-page grid gap-14 py-20 md:py-28 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden />
            SDET‑2 · SaaS Labs
          </span>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[76px]">
            Test Automation, <br className="hidden sm:block" />
            done <span className="text-gradient">right</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            I'm Prakash Singh — SDET‑2 at SaaS Labs specialising in{" "}
            <span className="text-foreground">Playwright</span>,{" "}
            <span className="text-foreground">TypeScript</span>, API testing with REST Assured, and
            performance engineering with JMeter.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/agent-system"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-sm transition-transform hover:scale-[1.02]"
            >
              Explore projects
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-muted"
            >
              <Download className="h-4 w-4" aria-hidden />
              Resume
            </Link>
          </div>

          <div className="mt-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Working with
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-foreground/70">
              {[
                { icon: Bot, label: "Playwright" },
                { icon: TerminalSquare, label: "TypeScript" },
                { icon: Waypoints, label: "REST Assured" },
                { icon: Workflow, label: "Selenium" },
                { icon: Gauge, label: "JMeter" },
                { icon: Database, label: "Mongo / ES" },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2">
                  <Icon className="h-4 w-4 text-primary" aria-hidden />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <WorkflowDiagram />
      </div>
    </section>
  );
}

function WorkflowDiagram() {
  const steps: { icon: typeof Globe; label: string }[] = [
    { icon: Globe, label: "Browser" },
    { icon: Bot, label: "Playwright" },
    { icon: Waypoints, label: "API / REST" },
    { icon: Cpu, label: "Service" },
    { icon: Database, label: "Mongo / ES" },
    { icon: LineChart, label: "Reports & Metrics" },
  ];
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-6 rounded-3xl opacity-70 blur-2xl"
        style={{ background: "var(--gradient-mesh)" }}
      />
      <div className="relative card-elevated p-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            End-to-end pipeline
          </p>
          <span className="inline-flex h-2 w-2 rounded-full bg-success" />
        </div>
        <ol className="space-y-3">
          {steps.map(({ icon: Icon, label }, i) => (
            <li key={label} className="relative">
              <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 shadow-xs transition-transform hover:-translate-y-0.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="font-medium">{label}</span>
                <span className="ml-auto font-mono text-[11px] text-muted-foreground">
                  0{i + 1}
                </span>
              </div>
              {i < steps.length - 1 && (
                <svg
                  className="mx-auto my-1 block h-5 w-4 text-border-strong"
                  viewBox="0 0 16 20"
                  aria-hidden
                >
                  <line
                    x1="8"
                    y1="0"
                    x2="8"
                    y2="20"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                    style={{ animation: "flow-dash 1.6s linear infinite" }}
                  />
                </svg>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ---------------- Metrics ---------------- */

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const dur = 1200;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(Math.round(eased * value));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);
  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

function Metrics() {
  const items: { icon: typeof Gauge; value: number; suffix: string; label: string }[] = [
    { icon: Sparkles, value: 5, suffix: "+", label: "Years experience" },
    { icon: FlaskConical, value: 3000, suffix: "+", label: "Automated tests" },
    { icon: Wrench, value: 120, suffix: "+", label: "APIs covered" },
    { icon: Gauge, value: 70, suffix: "%", label: "Regression time saved" },
    { icon: Radar, value: 3, suffix: "", label: "Product surfaces" },
  ];
  return (
    <section className="border-y border-border bg-surface">
      <div className="container-page grid grid-cols-2 gap-8 py-10 sm:grid-cols-3 lg:grid-cols-5">
        {items.map(({ icon: Icon, value, suffix, label }) => (
          <div key={label} className="flex items-start gap-3">
            <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="h-4 w-4" aria-hidden />
            </span>
            <div>
              <p className="font-display text-3xl font-semibold tracking-tight">
                <Counter value={value} suffix={suffix} />
              </p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Section header helper ---------------- */

function SectionHeader({
  eyebrow,
  title,
  desc,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  desc?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {desc && <p className="mt-3 text-muted-foreground">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

/* ---------------- Projects (combined) ---------------- */

const modules = [
  {
    number: "01",
    title: "End-to-End Automation Suite",
    tagline: "Playwright + TypeScript regression coverage across SaaS Labs web products.",
    problem:
      "Manual regression cycles couldn't keep pace with weekly releases across multiple surfaces.",
    solution:
      "Page-object driven Playwright suite in TypeScript with parallel execution, fixtures, and CI reporting.",
    stack: ["Playwright", "TypeScript", "GitHub Actions"],
    impact: [
      { label: "Regression cycle", value: "-70%" },
      { label: "Flaky tests", value: "<2%" },
      { label: "Releases / week", value: "3+" },
    ],
    arch: ["User", "Playwright", "Web App", "API", "Assertions"],
  },
  {
    number: "02",
    title: "API & Contract Testing",
    tagline: "REST Assured suites validating service contracts and business rules.",
    problem: "Service integrations broke silently when upstream teams shipped schema changes.",
    solution: "Contract-first suites with REST Assured — data-driven, CI-integrated.",
    stack: ["REST Assured", "Java", "Postman"],
    impact: [
      { label: "APIs covered", value: "120+" },
      { label: "Escaped defects", value: "-60%" },
      { label: "Feedback loop", value: "min" },
    ],
    arch: ["Client", "Contract Tests", "Service", "DB", "Assertions"],
  },
  {
    number: "03",
    title: "Performance Engineering",
    tagline:
      "JMeter and Python drivers profiling latency and throughput on Mongo and ElasticSearch.",
    problem:
      "Latency regressions surfaced only in production — no repeatable pre-release load signal.",
    solution:
      "Scenario-based JMeter plans and Python drivers profiling query latency, throughput, and error budgets.",
    stack: ["JMeter", "Python", "MongoDB", "ElasticSearch"],
    impact: [
      { label: "p95 latency", value: "-45%" },
      { label: "Throughput", value: "+2.3x" },
      { label: "Prod incidents", value: "-50%" },
    ],
    arch: ["Load Gen", "API", "Service", "Mongo / ES", "Metrics"],
  },
  {
    number: "04",
    title: "LLM Evaluation with DeepEval",
    tagline: "Golden datasets + DeepEval metrics wired into CI for regression-safe LLM releases.",
    problem: "Prompt and model changes silently shifted output quality with no baseline or diff.",
    solution:
      "Faithfulness, hallucination, relevancy, and toxicity metrics run on every PR against a versioned golden set.",
    stack: ["DeepEval", "Python", "OpenAI", "GitHub Actions"],
    impact: [
      { label: "Regressions caught", value: "35+" },
      { label: "Eval runs / week", value: "1.2k" },
      { label: "Review cycle", value: "-60%" },
    ],
    arch: ["Golden Set", "LLM App", "DeepEval", "Metrics", "CI Report"],
  },
];

const capabilities = [
  { icon: Bot, title: "Playwright Automation", desc: "TypeScript E2E for modern web apps." },
  {
    icon: Waypoints,
    title: "API Testing",
    desc: "REST Assured & Postman for contract + behaviour.",
  },
  { icon: Gauge, title: "Performance Testing", desc: "JMeter, Python load, latency & throughput." },
  {
    icon: Database,
    title: "Data Layer QA",
    desc: "MongoDB and ElasticSearch validation at scale.",
  },
  { icon: FlaskConical, title: "CI Quality Gates", desc: "GitHub Actions & Jenkins pipelines." },
  {
    icon: ShieldCheck,
    title: "Mentorship",
    desc: "Coaching juniors, sprint planning, agile delivery.",
  },
  {
    icon: FlaskConical,
    title: "LLM Evaluation (DeepEval)",
    desc: "Faithfulness, hallucination, relevancy — CI-native.",
  },
  { icon: Mic, title: "Voice / AI QA", desc: "Exploring evaluation of conversational systems." },
  { icon: Workflow, title: "Framework Design", desc: "Reusable patterns, fixtures, reporting." },
];

function AgentSystem() {
  return (
    <section className="container-page py-20">
      <SectionHeader
        eyebrow="Projects"
        title={<>One system. Every layer of quality.</>}
        desc="Case studies and capabilities combined into a single, coherent view of the work I ship."
        action={
          <Link
            to="/agent-system"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
          >
            View all projects <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        }
      />

      <div className="space-y-8">
        {modules.map((c) => (
          <article
            key={c.number}
            className="card-elevated hover:card-elevated-hover grid gap-6 p-6 md:grid-cols-[1fr_1.15fr] md:p-8"
          >
            <div>
              <p className="font-mono text-xs text-muted-foreground">{c.number}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2 text-muted-foreground">{c.tagline}</p>

              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Problem
                  </dt>
                  <dd className="mt-1 text-foreground/90">{c.problem}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Solution
                  </dt>
                  <dd className="mt-1 text-foreground/90">{c.solution}</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {c.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-3">
                <Link
                  to="/agent-system"
                  className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
                >
                  Read more <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a
                  href="https://github.com/PrakashSingh0268"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground hover:bg-muted"
                >
                  <Github className="h-4 w-4" aria-hidden /> GitHub
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Impact
              </p>
              <div className="mt-4 grid grid-cols-3 gap-4">
                {c.impact.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-2xl font-semibold tracking-tight text-primary">
                      {m.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-dashed border-border-strong bg-card p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Architecture
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                  {c.arch.map((n, i, arr) => (
                    <span key={n} className="flex items-center gap-2">
                      <span className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono">
                        {n}
                      </span>
                      {i < arr.length - 1 && (
                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Capabilities grid — merged from AI Lab */}
      <div className="mt-16">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Modules
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
              Capabilities inside the system
            </h3>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="card-elevated group cursor-default p-5 hover:card-elevated-hover"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h4 className="mt-4 font-display text-base font-semibold">{title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Experience ---------------- */

const experience = [
  {
    date: "Present",
    role: "SDET‑2",
    company: "SaaS Labs",
    bullets: [
      "End-to-end automation with Playwright and TypeScript across web products.",
      "API contract testing with REST Assured and Postman.",
      "Performance profiling with JMeter and Python on Mongo / ElasticSearch.",
      "Mentoring junior engineers and driving sprint planning in agile teams.",
    ],
    tech: ["Playwright", "TypeScript", "REST Assured", "Selenium", "JMeter"],
  },
];

function Experience() {
  return (
    <section className="container-page py-20">
      <SectionHeader eyebrow="Experience" title="Current role" />
      <ol className="relative space-y-8 border-l border-border pl-8">
        {experience.map((e) => (
          <li key={e.date} className="relative">
            <span className="absolute -left-[37px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background bg-primary shadow-sm" />
            <div className="card-elevated p-6">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="font-mono text-xs text-muted-foreground">{e.date}</p>
                <h3 className="font-display text-lg font-semibold">{e.role}</h3>
                <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                  <Building2 className="h-3.5 w-3.5" aria-hidden /> {e.company}
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-foreground/90">
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {e.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------------- Skills ---------------- */

const skillGroups = [
  {
    title: "Automation",
    items: ["Playwright", "Cypress", "Selenium"],
  },
  {
    title: "API Testing",
    items: ["REST Assured", "Postman"],
  },
  {
    title: "Performance & Data",
    items: ["JMeter", "Python", "MongoDB", "ElasticSearch"],
  },
  {
    title: "AI & LLM Evaluation",
    items: ["DeepEval", "Pytest"],
  },
  {
    title: "Languages & CI",
    items: ["TypeScript", "Java", "Python", "GitHub Actions", "Jenkins"],
  },
];

function Skills() {
  return (
    <section className="container-page py-20">
      <SectionHeader eyebrow="Skills" title="My technical toolkit" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {skillGroups.map((g) => (
          <div key={g.title} className="card-elevated p-6">
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              {g.title}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {g.items.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Quote ---------------- */

function Quote() {
  return (
    <section className="container-page py-16">
      <div className="card-elevated p-8 md:p-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
          Message from the author
        </p>
        <blockquote className="mt-4 font-display text-2xl leading-relaxed text-foreground/90 md:text-3xl">
          "Creativity is just connecting things. When you ask creative people how they did
          something, they feel a little guilty because they didn't really do it, they just saw
          something. It seemed obvious to them after a while."
        </blockquote>
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */

function CTA() {
  return (
    <section className="container-page pb-24 pt-8">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-foreground p-10 text-background md:p-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(600px 200px at 20% 0%, oklch(0.72 0.18 285 / 0.5), transparent 60%)",
          }}
        />
        <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-background/70">
              Let's connect
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Let's build reliable software together.
            </h2>
            <p className="mt-3 max-w-lg text-background/80">
              Open to conversations on automation, API, performance, and quality engineering.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground"
            >
              Get in touch <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-background/30 px-5 py-2.5 text-sm font-medium text-background hover:bg-background/10"
            >
              <ScrollText className="h-4 w-4" aria-hidden /> Resume
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Page ---------------- */

function HomePage() {
  return (
    <div>
      <Hero />
      <Metrics />
      <AgentSystem />
      <Experience />
      <Skills />
      <Quote />
      <CTA />
    </div>
  );
}
