import { Award, BadgeCheck, BookOpen, CalendarDays, ExternalLink, Trophy, Zap } from "lucide-react";

import { achievements, certification } from "@/lib/portfolio-data";

import { Reveal, Section } from "./shared";

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Credentials" title="Certifications">
      <Reveal>
        <div className="relative mx-auto max-w-3xl">
          <div
            className="absolute -inset-1 rounded-[1.75rem] bg-gradient-brand opacity-40 blur-xl animate-gradient"
            aria-hidden="true"
          />
          <div className="relative rounded-3xl bg-gradient-brand p-px animate-gradient">
            <div className="grid gap-6 rounded-[calc(1.5rem-1px)] bg-card p-7 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:p-10">
              <div className="relative mx-auto flex size-24 items-center justify-center rounded-full bg-gradient-soft sm:mx-0 sm:size-28">
                <span
                  className="absolute inset-0 rounded-full border border-dashed border-primary/50"
                  aria-hidden="true"
                />
                <Award className="size-11 text-cyan sm:size-12" aria-hidden="true" />
              </div>
              <div className="min-w-0 text-center sm:text-left">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan">
                  <BadgeCheck className="size-4" aria-hidden="true" />
                  {certification.issuer} Certified
                </p>
                <h3 className="mt-3 font-display text-xl font-bold leading-snug text-foreground sm:text-2xl">
                  {certification.name}
                </h3>
                <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="size-4 text-cyan" aria-hidden="true" />
                  Certification Date: {certification.date}
                </p>
                {certification.url ? (
                  <div className="mt-5">
                    <a
                      href={certification.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-5 text-sm font-semibold text-foreground transition-all hover:border-primary hover:shadow-glow"
                    >
                      View Certificate <ExternalLink className="size-4" />
                    </a>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

const achievementIcons = { hackathon: Zap, academic: Trophy, workshop: BookOpen };

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Beyond the classroom" title="Achievements & Activities">
      <div className="grid gap-5 md:grid-cols-3">
        {achievements.map((a, i) => {
          const Icon = achievementIcons[a.kind];
          return (
            <Reveal key={a.title} delay={i * 0.1}>
              <div className="glass glass-hover group h-full rounded-2xl p-7">
                <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-gradient-soft text-cyan transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{a.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
