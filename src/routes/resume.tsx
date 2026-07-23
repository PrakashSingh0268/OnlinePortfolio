import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Prakash Singh, SDET‑2" },
      {
        name: "description",
        content:
          "Resume of Prakash Singh — SDET‑2 at SaaS Labs. Test Automation, API Testing, Performance Engineering.",
      },
      { property: "og:title", content: "Resume — Prakash Singh" },
      { property: "og:description", content: "SDET‑2 at SaaS Labs · Playwright · TypeScript" },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <div className="container-page max-w-3xl py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            Resume
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Prakash Singh
          </h1>
          <p className="mt-2 text-muted-foreground">SDET‑2 at SaaS Labs · v2026.07</p>
        </div>
        <a
          href="https://www.linkedin.com/in/prakash-singh-023034351/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
        >
          <Download className="h-4 w-4" aria-hidden /> LinkedIn / PDF
        </a>
      </div>

      <section className="mt-12 space-y-8">
        <Row title="Summary">
          Experienced SDET with expertise in test automation, API testing, and performance
          engineering. Currently at SaaS Labs, focused on end-to-end automation using Playwright and
          TypeScript. Active mentor and contributor to sprint planning and agile delivery.
        </Row>
        <Row title="Experience">
          <ul className="space-y-4">
            {[
              {
                r: "SDET‑2",
                c: "SaaS Labs",
                d: "Present",
                notes:
                  "End-to-end Playwright + TypeScript automation, API contract testing, mentorship.",
              },
            ].map((e) => (
              <li key={e.r} className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-medium">
                    {e.r} · {e.c}
                  </p>
                  <p className="text-sm text-muted-foreground">{e.notes}</p>
                </div>
                <span className="font-mono text-xs text-muted-foreground">{e.d}</span>
              </li>
            ))}
          </ul>
        </Row>
        <Row title="Automation">Playwright · Cypress · Selenium</Row>
        <Row title="API Testing">REST Assured · Postman</Row>
        <Row title="Performance">JMeter · Python</Row>
        <Row title="Data">MongoDB · ElasticSearch</Row>
        <Row title="Languages">TypeScript · Java · Python</Row>
        <Row title="Writing">
          <a
            href="https://medium.com/@sparky0268"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-4"
          >
            medium.com/@sparky0268
          </a>
        </Row>
      </section>
    </div>
  );
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 border-t border-border pt-6 sm:grid-cols-[160px_1fr]">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </h2>
      <div className="text-sm text-foreground/90 leading-relaxed">{children}</div>
    </div>
  );
}
