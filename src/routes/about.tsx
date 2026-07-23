import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Experience — Prakash Singh, SDET‑2 at SaaS Labs" },
      {
        name: "description",
        content:
          "Experienced SDET with expertise in test automation, API testing, and performance engineering. Currently at SaaS Labs focused on end-to-end automation with Playwright and TypeScript.",
      },
      { property: "og:title", content: "Experience — Prakash Singh" },
      {
        property: "og:description",
        content:
          "SDET‑2 at SaaS Labs — Playwright, TypeScript, REST Assured, JMeter, MongoDB, ElasticSearch.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="container-page max-w-3xl py-20">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
        Experience
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Engineer by craft, tester by discipline.
      </h1>
      <div className="mt-8 space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          I'm Prakash Singh, an SDET‑2 at <span className="text-foreground">SaaS Labs</span>{" "}
          specialising in test automation, API testing, and performance engineering. My day-to-day
          focuses on end-to-end automation using <span className="text-foreground">Playwright</span>{" "}
          and <span className="text-foreground">TypeScript</span>.
        </p>
        <p>
          I've shipped automation across UI (Playwright, Cypress, Selenium), API layers (REST
          Assured, Postman), and performance stacks (JMeter, Python) — with data-layer validation
          against MongoDB and ElasticSearch.
        </p>
        <p>
          Beyond frameworks, I mentor junior engineers, contribute to sprint planning, and help the
          team ship faster with reliable quality gates. I also write on{" "}
          <a
            href="https://medium.com/@sparky0268"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-4"
          >
            Medium
          </a>{" "}
          about testing practice.
        </p>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {[
          { k: "Role", v: "SDET‑2 at SaaS Labs" },
          { k: "Focus", v: "Test Automation, API Testing, Performance Engineering" },
          { k: "Stack", v: "Playwright, TypeScript, Selenium, REST Assured, JMeter, Python" },
          { k: "Data", v: "MongoDB, ElasticSearch" },
        ].map((r) => (
          <div key={r.k} className="card-elevated p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {r.k}
            </p>
            <p className="mt-2 text-sm text-foreground/90">{r.v}</p>
          </div>
        ))}
      </div>

      <blockquote className="mt-14 border-l-4 border-primary/60 bg-surface p-6 text-base italic text-foreground/85">
        "Creativity is just connecting things. When you ask creative people how they did something,
        they feel a little guilty because they didn't really do it, they just saw something. It
        seemed obvious to them after a while."
      </blockquote>
    </div>
  );
}
