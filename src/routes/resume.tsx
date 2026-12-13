import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { certifications, education, experience, profile, skillGroups } from "@/content/profile";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Prakash Singh" },
      {
        name: "description",
        content:
          "Resume of Prakash Singh, SDET and AI Quality Engineer. Playwright, TypeScript, API testing, and DeepEval.",
      },
      { property: "og:title", content: "Resume — Prakash Singh" },
      { property: "og:description", content: "SDET | AI Quality Engineer" },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <div className="container-page max-w-3xl py-16 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
            Resume
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{profile.name}</h1>
          <p className="mt-2 text-muted-foreground">{profile.role}</p>
        </div>
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface"
        >
          LinkedIn profile
        </a>
      </div>

      <section className="mt-12">
        <Row title="Summary">
          {profile.title} at {profile.employer}. I build UI automation with Playwright and
          TypeScript, API tests with Rest Assured and Cucumber, and evaluation checks for AI
          replies with DeepEval.
        </Row>
        <Row title="Experience">
          <ul className="space-y-5">
            {experience.map((role) => (
              <li key={`${role.company}-${role.dates}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-medium">
                    {role.role} · {role.company}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">{role.dates}</p>
                </div>
                <p className="mt-1 text-muted-foreground">{role.location}</p>
                {role.points.length > 0 && (
                  <ul className="mt-2 list-disc space-y-1 pl-4">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </Row>
        <Row title="Skills">
          <ul className="space-y-2">
            {skillGroups.map((group) => (
              <li key={group.title}>
                <span className="text-foreground">{group.title}.</span>{" "}
                <span className="text-muted-foreground">{group.items.join(", ")}</span>
              </li>
            ))}
          </ul>
        </Row>
        <Row title="Education">
          <ul className="space-y-3">
            {education.map((item) => (
              <li key={item.school}>
                <p>{item.credential}</p>
                <p className="text-muted-foreground">{item.school}</p>
                <p className="font-mono text-xs text-muted-foreground">{item.dates}</p>
              </li>
            ))}
          </ul>
        </Row>
        <Row title="Certifications">
          <ul className="list-disc space-y-1 pl-4">
            {certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Row>
        <Row title="Contact">
          <p>
            <a className="underline underline-offset-4" href={profile.links.email}>
              {profile.email}
            </a>
          </p>
          <p className="mt-1">
            <a
              className="underline underline-offset-4"
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
            >
              github.com/PrakashSingh0268
            </a>
          </p>
        </Row>
      </section>
    </div>
  );
}

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 border-t border-border py-6 sm:grid-cols-[140px_1fr]">
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        {title}
      </h2>
      <div className="text-sm leading-relaxed text-foreground/90">{children}</div>
    </div>
  );
}
