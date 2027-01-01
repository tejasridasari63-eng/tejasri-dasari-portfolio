import { BarChart3, Building2, CalendarDays, CheckCircle2, Cloud } from "lucide-react";

import { internships } from "@/lib/portfolio-data";

import { Chip, Reveal, Section } from "./shared";

const icons = { data: BarChart3, cloud: Cloud };

export function Experience() {
  return (
    <Section id="experience" eyebrow="Hands-on learning" title="Internship Experience">
      <ol className="relative space-y-8 before:absolute before:bottom-2 before:left-6 before:top-2 before:w-px before:bg-linear-to-b before:from-cyan before:via-primary before:to-transparent sm:before:left-7">
        {internships.map((job, i) => {
          const Icon = icons[job.kind];
          return (
            <li key={job.role} className="relative pl-16 sm:pl-20">
              <Reveal delay={i * 0.1}>
                <span className="absolute left-0 top-0 flex size-12 items-center justify-center rounded-2xl border border-primary/40 bg-background text-cyan shadow-glow sm:size-14">
                  <Icon className="size-5 sm:size-6" aria-hidden="true" />
                </span>
                <div className="glass glass-hover rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <p className="inline-flex min-w-0 items-center gap-2 text-sm font-medium text-muted-foreground">
                      <Building2 className="size-4 shrink-0 text-cyan" aria-hidden="true" />
                      {job.organization}
                    </p>
                    {job.period ? (
                      <p className="inline-flex items-center gap-2 text-sm font-medium text-cyan">
                        <CalendarDays className="size-4" aria-hidden="true" />
                        {job.period}
                      </p>
                    ) : null}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-foreground sm:text-2xl">
                    {job.role}
                  </h3>
                  <ul className="mt-5 space-y-2.5">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 text-muted-foreground">
                        <CheckCircle2
                          className="mt-0.5 size-5 shrink-0 text-cyan"
                          aria-hidden="true"
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <li key={t}>
                        <Chip>{t}</Chip>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
