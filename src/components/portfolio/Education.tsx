import { BookOpen, CalendarDays, GraduationCap, School } from "lucide-react";

import { education } from "@/lib/portfolio-data";

import { Reveal, Section } from "./shared";

const icons = { degree: GraduationCap, college: BookOpen, school: School };

export function Education() {
  return (
    <Section id="education" eyebrow="Academic journey" title="My Education">
      <ol className="relative space-y-8 before:absolute before:bottom-2 before:left-6 before:top-2 before:w-px before:bg-linear-to-b before:from-primary before:via-violet before:to-transparent sm:before:left-7">
        {education.map((e, i) => {
          const Icon = icons[e.kind];
          return (
            <li key={e.title} className="relative pl-16 sm:pl-20">
              <Reveal delay={i * 0.1}>
                <span className="absolute left-0 top-0 flex size-12 items-center justify-center rounded-2xl border border-primary/40 bg-background text-cyan shadow-glow sm:size-14">
                  <Icon className="size-5 sm:size-6" aria-hidden="true" />
                </span>
                <div className="glass glass-hover rounded-2xl p-6 sm:p-7">
                  <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                    <div className="min-w-0">
                      <p className="mb-2 inline-flex items-center gap-2 text-sm font-medium text-cyan">
                        <CalendarDays className="size-4" aria-hidden="true" />
                        {e.period}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
                        {e.title}
                      </h3>
                      <p className="mt-2 text-muted-foreground">{e.institution}</p>
                    </div>
                    <div className="w-fit rounded-xl border border-border bg-gradient-soft px-5 py-3 sm:text-right">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        {e.scoreLabel}
                      </p>
                      <p className="font-display text-2xl font-bold text-foreground">{e.score}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
