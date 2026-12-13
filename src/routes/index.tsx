import { createFileRoute, Link } from "@tanstack/react-router";
import { CaseStudy } from "@/components/case-study";
import { ExperienceList } from "@/components/experience-list";
import { ParticleField } from "@/components/particle-field";
import {
  about,
  aiProjects,
  automationProjects,
  experience,
  profile,
  skillGroups,
} from "@/content/profile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prakash Singh — SDET | AI Quality Engineer" },
      {
        name: "description",
        content:
          "Prakash Singh, SDET and AI Quality Engineer. Playwright, TypeScript, API testing, and DeepEval.",
      },
      { property: "og:title", content: "Prakash Singh — SDET | AI Quality Engineer" },
      {
        property: "og:description",
        content:
          "Test automation, software quality, and AI response evaluation. Playwright, TypeScript, and DeepEval.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_85%_15%,oklch(0.26_0.045_250/0.55),transparent_52%),radial-gradient(ellipse_at_8%_100%,oklch(0.22_0.04_295/0.35),transparent_46%)]">
        <ParticleField />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-16 bg-gradient-to-b from-transparent to-background" />
        <div className="container-page relative z-10 py-20 md:py-28">
          <p className="text-sm text-muted-foreground">{profile.name}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            {profile.role}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {profile.positioning}
          </p>
          <p className="mt-4 text-sm text-foreground/80">
            {profile.title} at {profile.employer}
            <span className="text-muted-foreground"> · {profile.location}</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#automation"
              className="inline-flex items-center rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
            >
              See the projects
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface"
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="container-page scroll-mt-24 border-t border-border py-16 md:py-20"
      >
        <SectionLabel>About</SectionLabel>
        <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-foreground/90">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section
        id="skills"
        className="container-page scroll-mt-24 border-t border-border py-16 md:py-20"
      >
        <SectionLabel>Core skills</SectionLabel>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">What I work with.</h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="bg-background p-6 md:p-8">
              <h3 className="text-sm font-semibold">{group.title}</h3>
              <p className="mt-3 font-mono text-xs leading-relaxed text-primary">
                {group.items.join(" · ")}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{group.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="automation"
        className="container-page scroll-mt-24 border-t border-border py-16 md:py-20"
      >
        <SectionLabel>Automation</SectionLabel>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">
          Automation I have published.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          A Playwright suite for a Kanban board, and a Rest Assured framework for API checks. Both
          are on GitHub.
        </p>
        <div className="mt-8">
          {automationProjects.map((project) => (
            <CaseStudy key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section
        id="ai"
        className="container-page scroll-mt-24 border-t border-border py-16 md:py-20"
      >
        <SectionLabel>AI evaluation</SectionLabel>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">
          Checking AI replies with DeepEval.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          A suite that asks a product assistant a fixed set of questions and scores the answers.
        </p>
        <div className="mt-8">
          {aiProjects.map((project) => (
            <CaseStudy key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section
        id="experience"
        className="container-page scroll-mt-24 border-t border-border py-16 md:py-20"
      >
        <SectionLabel>Experience</SectionLabel>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">Professional experience</h2>
        <div className="mt-8">
          <ExperienceList roles={experience} />
        </div>
      </section>

      <section
        id="contact"
        className="container-page scroll-mt-24 border-t border-border py-16 md:py-20"
      >
        <SectionLabel>Contact</SectionLabel>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">Happy to connect.</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Email is the best way to reach me. You will also find the resume, LinkedIn, and GitHub
          here.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={profile.links.email}
            className="inline-flex items-center rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
          >
            {profile.email}
          </a>
          <Link
            to="/resume"
            className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface"
          >
            Resume
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface"
          >
            Contact details
          </Link>
        </div>
      </section>
    </div>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{children}</p>
  );
}
