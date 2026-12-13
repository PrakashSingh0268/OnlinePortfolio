import { Link } from "@tanstack/react-router";
import { profile } from "@/content/profile";

const nav = [
  { to: "/agent-system", label: "Work" },
  { to: "/about", label: "Experience" },
  { to: "/resume", label: "Resume" },
] as const;

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="min-w-0">
          <span className="block truncate text-sm font-semibold tracking-tight">
            {profile.name}
          </span>
          <span className="block truncate text-[11px] text-muted-foreground">{profile.role}</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm text-muted-foreground hover:text-foreground data-[status=active]:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          className="inline-flex shrink-0 items-center rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
        >
          Contact
        </Link>
      </div>
      <nav className="container-page flex gap-5 border-t border-border py-2.5 md:hidden">
        {nav.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="text-sm text-muted-foreground data-[status=active]:text-foreground"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {profile.role} · {profile.employer}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <li>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.links.email} className="text-muted-foreground hover:text-foreground">
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
