import { createFileRoute } from "@tanstack/react-router";
import { CaseStudy } from "@/components/case-study";
import { aiProjects, automationProjects } from "@/content/profile";

export const Route = createFileRoute("/agent-system")({
  head: () => ({
    meta: [
      { title: "Work — Prakash Singh" },
      {
        name: "description",
        content:
          "Playwright and TypeScript tests, a Rest Assured API framework, and a DeepEval suite for chat replies.",
      },
      { property: "og:title", content: "Work — Prakash Singh" },
      {
        property: "og:description",
        content:
          "UI automation, an API framework, and a DeepEval suite for chat replies.",
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <div className="container-page py-16 md:py-20">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Work</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
        A few projects I can share.
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        UI automation, an API framework, and a DeepEval suite for chat replies. Please have a look
        on GitHub if you would like to go through the code.
      </p>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Automation</h2>
        {automationProjects.map((project) => (
          <CaseStudy key={project.id} project={project} />
        ))}
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">AI evaluation</h2>
        {aiProjects.map((project) => (
          <CaseStudy key={project.id} project={project} />
        ))}
      </section>
    </div>
  );
}
