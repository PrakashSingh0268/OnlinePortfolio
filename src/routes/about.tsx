import { createFileRoute } from "@tanstack/react-router";
import { ExperienceList } from "@/components/experience-list";
import { about, experience, profile } from "@/content/profile";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Experience — Prakash Singh" },
      {
        name: "description",
        content:
          "Prakash Singh is an SDET 2 at Atoms AI (SaaS Labs), previously Paytm, Mindfire Solutions, and Accenture.",
      },
      { property: "og:title", content: "Experience — Prakash Singh" },
      {
        property: "og:description",
        content: "SDET | AI Quality Engineer. Automation, API testing, and DeepEval.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="container-page py-16 md:py-20">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
        Experience
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
        {profile.role}
      </h1>
      <div className="mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-foreground/90">
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-14">
        <ExperienceList roles={experience} />
      </div>
    </div>
  );
}
