import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail, BookOpen, Code } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Prakash Singh" },
      {
        name: "description",
        content:
          "Get in touch with Prakash Singh for AI Quality Engineering roles, consulting, or collaboration.",
      },
      { property: "og:title", content: "Contact Prakash Singh" },
      {
        property: "og:description",
        content: "Open to AI Quality Engineering roles, consulting, and collaboration.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="container-page grid max-w-5xl gap-14 py-20 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Contact</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Let's build reliable AI together.
        </h1>
        <p className="mt-4 text-muted-foreground">
          I'm open to discussing AI Quality Engineering roles, consulting engagements, or just
          talking shop about testing agents and LLMs.
        </p>

        <ul className="mt-8 space-y-3 text-sm">
          <li>
            <a
              href="mailto:prakashsinghsdet@gmail.com"
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              <Mail className="h-4 w-4 text-primary" aria-hidden /> prakashsinghsdet@gmail.com
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/prakash-singh-023034351/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              <Linkedin className="h-4 w-4 text-primary" aria-hidden /> LinkedIn
            </a>
          </li>
          <li>
            <a
              href="https://www.hackerrank.com/profile/000000268sparky"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              <Code className="h-4 w-4 text-primary" aria-hidden /> HackerRank
            </a>
          </li>
          <li>
            <a
              href="https://github.com/prakashsingh0268"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              <Github className="h-4 w-4 text-primary" aria-hidden /> GitHub
            </a>
          </li>
          <li>
            <a
              href="https://medium.com/@sparky0268"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              <BookOpen className="h-4 w-4 text-primary" aria-hidden /> Medium
            </a>
          </li>
        </ul>
      </div>

      <div className="card-elevated p-6 md:p-8">
        <p className="font-display text-lg font-semibold">Prefer a direct message?</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Drop me an email at{" "}
          <a className="underline hover:text-primary" href="mailto:prakashsinghsdet@gmail.com">
            prakashsinghsdet@gmail.com
          </a>{" "}
          or connect on{" "}
          <a
            className="underline hover:text-primary"
            href="https://www.linkedin.com/in/prakash-singh-023034351/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          . I usually respond within 48 hours.
        </p>
      </div>
    </div>
  );
}
