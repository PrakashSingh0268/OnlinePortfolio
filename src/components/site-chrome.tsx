import { Link } from "@tanstack/react-router";
import { Github, Linkedin, BookOpen, Code } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/agent-system", label: "Projects" },
  { to: "/about", label: "Experience" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background font-display text-sm font-bold">
            PS
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight">
            Prakash Singh
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground data-[status=active]:font-medium"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          className="inline-flex items-center rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background shadow-sm transition-transform hover:scale-[1.02]"
        >
          Get in touch
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-surface">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-background font-display text-sm font-bold">
                PS
              </span>
              <div className="leading-tight">
                <p className="font-display text-base font-semibold">Prakash Singh</p>
                <p className="text-xs text-muted-foreground">SDET‑2 at SaaS Labs</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Test Automation · API Testing · Performance Engineering. Building reliable frameworks
              with Playwright, TypeScript, and modern tooling.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-foreground/80 hover:text-foreground">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/resume" className="text-foreground/80 hover:text-foreground">
                  Resume
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-foreground/80 hover:text-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Connect
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href="https://github.com/PrakashSingh0268"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground"
                >
                  <Github className="h-4 w-4" aria-hidden /> GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/prakash-singh-023034351/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground"
                >
                  <Linkedin className="h-4 w-4" aria-hidden /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.hackerrank.com/profile/000000268sparky"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground"
                >
                  <Code className="h-4 w-4" aria-hidden /> HackerRank
                </a>
              </li>
              <li>
                <a
                  href="https://medium.com/@sparky0268"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground"
                >
                  <BookOpen className="h-4 w-4" aria-hidden /> Medium
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Prakash Singh. All rights reserved.</p>
          <p>Built with intent · Playwright · TypeScript · SaaS Labs</p>
        </div>
      </div>
    </footer>
  );
}
