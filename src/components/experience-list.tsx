import type { Role } from "@/content/profile";

export function ExperienceList({ roles }: { roles: Role[] }) {
  return (
    <ol className="border-t border-border">
      {roles.map((role) => (
        <li key={`${role.company}-${role.dates}`} className="border-b border-border py-8">
          <div className="grid gap-3 md:grid-cols-[220px_1fr] md:gap-12">
            <div>
              <p className="font-mono text-xs text-muted-foreground">{role.dates}</p>
              <p className="mt-2 text-sm text-muted-foreground">{role.location}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                {role.role}
                <span className="font-normal text-muted-foreground"> · {role.company}</span>
              </h3>
              {role.points.length > 0 && (
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-foreground/90">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
