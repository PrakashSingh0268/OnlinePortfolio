import { useEffect, useRef, useState, type ComponentType } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Prakash Singh" },
      {
        name: "description",
        content: "Contact Prakash Singh, SDET and AI Quality Engineer.",
      },
      { property: "og:title", content: "Contact — Prakash Singh" },
      { property: "og:description", content: "Email, phone, LinkedIn, and GitHub." },
    ],
  }),
  component: ContactPage,
});

type MarkProps = { className?: string };

const direct = [
  {
    id: "email",
    label: "Email",
    value: profile.email,
    href: profile.links.email,
    icon: Mail,
    tone: "text-primary",
  },
  {
    id: "india",
    label: "India",
    value: profile.phones.india,
    href: profile.links.phoneIndia,
    icon: Phone,
    tone: "text-foreground",
  },
  {
    id: "usca",
    label: "US/CA",
    value: profile.phones.usca,
    href: profile.links.phoneUsCa,
    icon: Phone,
    tone: "text-foreground",
  },
] as const;

const profiles = [
  {
    label: "LinkedIn",
    value: "prakash-singh-023034351",
    href: profile.links.linkedin,
    icon: Linkedin,
    tone: "text-[oklch(0.75_0.05_230)]",
  },
  {
    label: "GitHub",
    value: "PrakashSingh0268",
    href: profile.links.github,
    icon: Github,
    tone: "text-foreground",
  },
  {
    label: "Medium",
    value: "@sparky0268",
    href: profile.links.medium,
    icon: MediumMark,
    tone: "text-foreground",
  },
  {
    label: "HackerRank",
    value: "000000268sparky",
    href: profile.links.hackerrank,
    icon: HackerRankMark,
    tone: "text-success",
  },
] as const;

function MediumMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <ellipse cx="6.6" cy="12" rx="6.2" ry="6.6" />
      <ellipse cx="16.15" cy="12" rx="3.05" ry="6.2" />
      <ellipse cx="21.55" cy="12" rx="1.25" ry="5.7" />
    </svg>
  );
}

function HackerRankMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M5.6 4.4h3v6.2h6.8V4.4h3v15.2h-3v-6.4H8.6v6.4h-3z" />
    </svg>
  );
}

function copyWithSelection(text: string) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  document.body.append(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("copy failed");
}

async function copyText(text: string) {
  try {
    if (!navigator.clipboard?.writeText) throw new Error("clipboard unavailable");
    await navigator.clipboard.writeText(text);
  } catch {
    copyWithSelection(text);
  }
}

function ContactPage() {
  const [copied, setCopied] = useState<string | null>(null);
  const resetRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetRef.current) clearTimeout(resetRef.current);
    };
  }, []);

  const copy = async (id: string, value: string) => {
    try {
      await copyText(value);
    } catch {
      setCopied(null);
      return;
    }
    setCopied(id);
    if (resetRef.current) clearTimeout(resetRef.current);
    resetRef.current = setTimeout(() => setCopied(null), 1800);
  };

  const copiedLabel = direct.find((item) => item.id === copied)?.label;

  return (
    <div className="container-page max-w-3xl py-16 md:py-20">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Contact</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Get in touch.</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
        I am an {profile.title} at {profile.employer}, based in {profile.location}. Please write or
        call if you would like to talk.
      </p>

      <p className="sr-only" aria-live="polite">
        {copiedLabel ? `${copiedLabel} copied` : ""}
      </p>

      <section className="mt-12" aria-labelledby="direct-contact">
        <h2
          id="direct-contact"
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
        >
          Email and phone
        </h2>
        <div className="mt-4 border-y border-border">
          <DirectRow
            item={direct[0]}
            copied={copied === direct[0].id}
            onCopy={() => void copy(direct[0].id, direct[0].value)}
          />
          <div className="grid divide-y divide-border border-t border-border md:grid-cols-2 md:divide-x md:divide-y-0 md:divide-border">
            {direct.slice(1).map((item) => (
              <DirectRow
                key={item.id}
                item={item}
                copied={copied === item.id}
                onCopy={() => void copy(item.id, item.value)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="online-profiles">
        <h2
          id="online-profiles"
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
        >
          Profiles
        </h2>
        <ul className="mt-3 grid sm:grid-cols-2 sm:gap-x-10">
          {profiles.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group -mx-2 flex items-center gap-3 rounded-lg px-2 py-3.5 transition-colors hover:bg-foreground/[0.04]"
              >
                <Mark icon={item.icon} tone={item.tone} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block break-words font-mono text-sm text-foreground">
                    {item.value}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none motion-reduce:group-hover:translate-none"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Mark({ icon: Icon, tone }: { icon: ComponentType<MarkProps>; tone: string }) {
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground/[0.045] transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0",
        tone,
      )}
    >
      <Icon className="size-[18px]" />
    </span>
  );
}

function SoftBreak({ value }: { value: string }) {
  const at = value.indexOf("@");
  if (at === -1) return value;
  return (
    <>
      {value.slice(0, at)}
      <wbr />
      {value.slice(at)}
    </>
  );
}

function DirectRow({
  item,
  copied,
  onCopy,
}: {
  item: (typeof direct)[number];
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg px-1 py-1 transition-colors hover:bg-foreground/[0.03] sm:px-2">
      <a href={item.href} className="group flex min-w-0 flex-1 items-center gap-4 py-4">
        <Mark icon={item.icon} tone={item.tone} />
        <span className="min-w-0">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {item.label}
          </span>
          <span className="mt-0.5 block font-mono text-sm text-foreground sm:text-[15px]">
            <SoftBreak value={item.value} />
          </span>
        </span>
      </a>
      <button
        type="button"
        onClick={onCopy}
        className={cn(
          "inline-flex h-8 min-w-[5.25rem] shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-[11px] font-medium tracking-wide text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground",
          copied && "text-success hover:bg-transparent hover:text-success",
        )}
      >
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
