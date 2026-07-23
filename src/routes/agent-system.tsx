import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChevronRight,
  Cpu,
  Database,
  FlaskConical,
  Gauge,
  Github,
  Globe,
  LineChart,
  Mic,
  ScrollText,
  ShieldCheck,
  Waypoints,
  Workflow,
} from "lucide-react";

export const Route = createFileRoute("/agent-system")({
  head: () => ({
    meta: [
      { title: "Projects — Prakash Singh" },
      {
        name: "description",
        content:
          "Selected projects across Playwright automation, API testing, performance engineering, and LLM evaluation for AI-powered systems.",
      },
      { property: "og:title", content: "Projects — Prakash Singh" },
      {
        property: "og:description",
        content:
          "Project case studies in automation, API, performance, and LLM evaluation built at SaaS Labs and beyond.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AgentSystemPage,
});

const modules = [
  {
    slug: "e2e-playwright-automation",
    number: "01",
    title: "End-to-End Automation Suite",
    tagline:
      "Playwright + TypeScript framework driving regression coverage for SaaS Labs web products.",
    problem:
      "Manual regression cycles couldn't keep pace with weekly releases across multiple product surfaces.",
    solution:
      "Built a page-object-driven Playwright suite in TypeScript with parallel execution, fixtures, and CI reporting for stable end-to-end signal on every PR.",
    stack: ["Playwright", "TypeScript", "GitHub Actions"],
    impact: [
      { label: "Regression cycle", value: "-70%" },
      { label: "Flaky tests", value: "<2%" },
      { label: "Releases / week", value: "3+" },
    ],
    arch: ["User", "Playwright", "Web App", "API", "Assertions"],
  },
  {
    slug: "api-contract-testing",
    number: "02",
    title: "API & Contract Testing",
    tagline: "REST Assured suites validating service contracts and business rules.",
    problem: "Service integrations broke silently when upstream teams shipped schema changes.",
    solution:
      "Contract-first suites with REST Assured (Java) — data-driven, run in CI, catch schema and behavioural regressions before deploy.",
    stack: ["REST Assured", "Java", "Postman"],
    impact: [
      { label: "APIs covered", value: "120+" },
      { label: "Escaped defects", value: "-60%" },
      { label: "Feedback loop", value: "min" },
    ],
    arch: ["Client", "Contract Tests", "Service", "DB", "Assertions"],
  },
  {
    slug: "performance-engineering",
    number: "03",
    title: "Performance Engineering",
    tagline:
      "JMeter and Python load tests with MongoDB and ElasticSearch backends under sustained load.",
    problem:
      "Latency regressions surfaced only in production — no repeatable pre-release load signal.",
    solution:
      "Scenario-based JMeter plans and Python drivers profiling query latency, throughput, and error budgets across Mongo and ES clusters.",
    stack: ["JMeter", "Python", "MongoDB", "ElasticSearch"],
    impact: [
      { label: "p95 latency", value: "-45%" },
      { label: "Throughput", value: "+2.3x" },
      { label: "Prod incidents", value: "-50%" },
    ],
    arch: ["Load Gen", "API", "Service", "Mongo / ES", "Metrics"],
  },
  {
    slug: "llm-evaluation-deepeval",
    number: "04",
    title: "LLM Evaluation with DeepEval",
    tagline:
      "Regression-safe evaluation harness for LLM apps — faithfulness, hallucination, relevancy, and toxicity as CI signals.",
    problem:
      "Prompt and model changes silently shifted output quality with no baseline and no reviewable diff — bugs surfaced only after release.",
    solution:
      "Golden datasets + DeepEval metrics (G-Eval, Faithfulness, Answer Relevancy, Hallucination, Toxicity) wired into GitHub Actions so every PR reports quality deltas against a versioned baseline.",
    stack: ["DeepEval", "Python", "OpenAI", "GitHub Actions", "Pytest"],
    impact: [
      { label: "Regressions caught", value: "35+" },
      { label: "Eval runs / week", value: "1.2k" },
      { label: "Review cycle", value: "-60%" },
    ],
    arch: ["Golden Set", "LLM App", "DeepEval", "Metrics", "CI Report"],
  },
];

const capabilities = [
  { icon: Bot, title: "Playwright Automation", desc: "TypeScript-first E2E for modern web apps." },
  {
    icon: Waypoints,
    title: "API Testing",
    desc: "REST Assured & Postman for contract and behaviour.",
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
    desc: "Faithfulness, hallucination, relevancy, toxicity — as CI signals.",
  },
  { icon: Mic, title: "Voice / AI QA", desc: "Exploring evaluation of conversational systems." },
  {
    icon: Workflow,
    title: "Framework Design",
    desc: "Reusable patterns, fixtures, and reporting.",
  },
];

function AgentSystemPage() {
  return (
    <div className="container-page py-20">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Projects</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        One system. Every layer of quality.
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        A unified view of the automation, API, performance, and evaluation work I ship as an SDET‑2
        at SaaS Labs — case studies and capabilities in one place.
      </p>

      {/* Pipeline strip */}
      <div className="mt-10 rounded-2xl border border-dashed border-border-strong bg-surface p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            { icon: Globe, label: "Trigger" },
            { icon: Bot, label: "Playwright" },
            { icon: Waypoints, label: "API / REST" },
            { icon: Cpu, label: "Service" },
            { icon: Database, label: "Mongo / ES" },
            { icon: LineChart, label: "Reports" },
          ].map(({ icon: Icon, label }, i, arr) => (
            <span key={label} className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 font-mono">
                <Icon className="h-3.5 w-3.5 text-primary" aria-hidden />
                {label}
              </span>
              {i < arr.length - 1 && (
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Case study modules */}
      <div className="mt-14 space-y-8">
        {modules.map((c) => (
          <article
            key={c.slug}
            className="card-elevated hover:card-elevated-hover grid gap-6 p-6 md:grid-cols-[1fr_1.15fr] md:p-8"
          >
            <div>
              <p className="font-mono text-xs text-muted-foreground">{c.number}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">{c.title}</h2>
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

      {/* Capabilities grid */}
      <div className="mt-20">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Capabilities behind the projects
            </h2>
            <p className="mt-3 text-muted-foreground">
              The reusable practices, tools, and disciplines behind every case study above.
            </p>
          </div>
          <a
            href="https://medium.com/@sparky0268"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
          >
            Read on Medium <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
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
              <h3 className="mt-4 font-display text-base font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 flex flex-wrap gap-3">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
        >
          Work with me <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <Link
          to="/about"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
        >
          <ScrollText className="h-4 w-4" aria-hidden /> Experience
        </Link>
      </div>
    </div>
  );
}
