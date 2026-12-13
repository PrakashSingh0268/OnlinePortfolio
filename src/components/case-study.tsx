import type { ReactNode } from "react";
import type { Project } from "@/content/profile";

export function CaseStudy({ project }: { project: Project }) {
  return (
    <article id={project.id} className="border-t border-border py-10 md:py-12">
      <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
        <div>
          <p className="font-mono text-xs text-primary">{project.number}</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">{project.title}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex text-sm font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            See the code
          </a>
        </div>

        <dl className="space-y-6 text-sm leading-relaxed">
          <Field label="Overview">{project.overview}</Field>
          <Field label="Problem">{project.problem}</Field>
          <Field label="Architecture">
            <ul className="list-disc space-y-1.5 pl-4">
              {project.architecture.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Field>
          <Field label="How it works">
            <ul className="list-disc space-y-1.5 pl-4">
              {project.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Field>
        </dl>
      </div>
    </article>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-2 text-foreground/90">{children}</dd>
    </div>
  );
}
