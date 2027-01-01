import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Star } from "lucide-react";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { projects, type Project } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

import { Chip, Reveal, Section } from "./shared";

function ProjectLinks({ project }: { project: Project }) {
  if (!project.githubUrl && !project.liveUrl) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 text-sm font-medium text-foreground transition-colors hover:border-primary"
        >
          <Github className="size-4" /> GitHub
        </a>
      ) : null}
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 text-sm font-medium text-foreground transition-colors hover:border-primary"
        >
          <ExternalLink className="size-4" /> Live Demo
        </a>
      ) : null}
    </div>
  );
}

function Metrics({ project, compact }: { project: Project; compact?: boolean }) {
  if (!project.metrics) return null;
  return (
    <dl className={cn("grid gap-3", compact ? "sm:grid-cols-3" : "sm:grid-cols-3")}>
      {project.metrics.map((m) => (
        <div key={m.label} className="rounded-xl border border-border bg-gradient-soft p-4">
          <dd className="font-display text-2xl font-bold text-foreground">{m.value}</dd>
          <dt className="mt-1 text-xs leading-snug text-muted-foreground">{m.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const featured = project.featured === true;
  return (
    <article
      className={cn(
        "glass glass-hover group flex h-full flex-col overflow-hidden rounded-3xl",
        featured && "lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]",
      )}
    >
      <div className={cn("relative overflow-hidden", featured ? "lg:min-h-full" : "")}>
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1536}
          height={960}
          loading="lazy"
          className={cn(
            "w-full object-cover transition-transform duration-700 group-hover:scale-105",
            featured ? "aspect-[16/10] lg:absolute lg:inset-0 lg:h-full" : "aspect-[16/10]",
          )}
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 rounded-full border border-border bg-background/70 px-3 py-1 font-display text-xs font-semibold text-foreground backdrop-blur-md">
          Project {project.number}
        </span>
        {featured ? (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3 py-1 text-xs font-semibold text-primary-foreground">
            <Star className="size-3.5" aria-hidden="true" /> Featured
          </span>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-6 sm:p-8">
        <h3
          className={cn(
            "font-display font-bold text-foreground",
            featured ? "text-2xl sm:text-3xl" : "text-2xl",
          )}
        >
          {project.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-cyan">{project.subtitle}</p>
        <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>

        {featured ? (
          <div className="mt-6">
            <Metrics project={project} compact />
          </div>
        ) : null}

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((t) => (
            <li key={t}>
              <Chip>{t}</Chip>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
          <button
            type="button"
            onClick={onOpen}
            aria-label={`View details of ${project.name}`}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary hover:bg-primary/20 hover:shadow-glow focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            View Details
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const selected = projects.find((p) => p.id === openId) ?? null;

  return (
    <Section
      id="projects"
      eyebrow="Things I've built"
      title="Featured Projects"
      description="Practical work across AI, NLP, machine learning and web development."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal
            key={p.id}
            delay={p.featured ? 0 : (i - 1) * 0.1}
            className={p.featured ? "lg:col-span-2" : undefined}
          >
            <ProjectCard project={p} onOpen={() => setOpenId(p.id)} />
          </Reveal>
        ))}
      </div>

      <Dialog open={selected !== null} onOpenChange={(o) => !o && setOpenId(null)}>
        <DialogContent className="max-h-[90svh] w-[calc(100%-2rem)] max-w-3xl gap-0 overflow-y-auto rounded-3xl border-border bg-card p-0 sm:rounded-3xl">
          {selected ? (
            <>
              <img
                src={selected.image}
                alt={selected.imageAlt}
                width={1536}
                height={960}
                className="aspect-[16/8] w-full object-cover"
              />
              <div className="space-y-7 p-6 sm:p-8">
                <DialogHeader className="space-y-2 text-left">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan">
                    Project {selected.number}
                  </p>
                  <DialogTitle className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                    {selected.name}
                  </DialogTitle>
                  <p className="text-sm font-medium text-cyan">{selected.subtitle}</p>
                  <DialogDescription className="pt-2 text-base leading-relaxed text-muted-foreground">
                    {selected.description}
                  </DialogDescription>
                </DialogHeader>

                <div>
                  <h4 className="mb-3 font-display text-base font-semibold text-foreground">
                    {selected.metrics ? "Key Features and Achievements" : "Key Features"}
                  </h4>
                  <ul className="space-y-2.5">
                    {selected.features.map((f) => (
                      <li key={f} className="flex gap-3 text-muted-foreground">
                        <CheckCircle2
                          className="mt-0.5 size-5 shrink-0 text-cyan"
                          aria-hidden="true"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selected.metrics ? (
                  <div>
                    <h4 className="mb-3 font-display text-base font-semibold text-foreground">
                      Model Performance
                    </h4>
                    <Metrics project={selected} />
                  </div>
                ) : null}

                <div>
                  <h4 className="mb-3 font-display text-base font-semibold text-foreground">
                    Technologies
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {selected.technologies.map((t) => (
                      <li key={t}>
                        <Chip>{t}</Chip>
                      </li>
                    ))}
                  </ul>
                </div>

                <ProjectLinks project={selected} />
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
