import { animate, useInView } from "framer-motion";
import { Briefcase, Code2, FolderGit2, GraduationCap, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { aboutParagraphs } from "@/lib/portfolio-data";

import { Reveal, Section } from "./shared";

function Counter({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  // Starts at the real value so it is correct before scripts run.
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, to]);

  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}

type Highlight = { icon: LucideIcon; label: string; value: React.ReactNode; note: string };

const highlights: Highlight[] = [
  {
    icon: GraduationCap,
    label: "CGPA",
    value: (
      <>
        <Counter to={9.28} decimals={2} />
        <span className="text-xl text-muted-foreground">/10</span>
      </>
    ),
    note: "B.Tech – Computer Science",
  },
  { icon: Code2, label: "Programming", value: "C & Python", note: "Core languages" },
  {
    icon: FolderGit2,
    label: "Projects",
    value: <Counter to={3} />,
    note: "Featured Projects",
  },
  {
    icon: Briefcase,
    label: "Internship",
    value: "Data Science & AWS with AI",
    note: "APP Genesis Soft Solutions",
  },
];

export function About() {
  return (
    <Section id="about" eyebrow="Who I am" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {aboutParagraphs.map((p, i) => (
            <p key={p} className={i === 0 ? "text-foreground/90" : undefined}>
              {p}
            </p>
          ))}
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.08}>
              <div className="glass glass-hover flex h-full flex-col rounded-2xl p-6">
                <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-gradient-soft text-cyan">
                  <h.icon className="size-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {h.label}
                </p>
                <p className="mt-2 font-display text-2xl font-bold leading-tight text-foreground">
                  {h.value}
                </p>
                <p className="mt-auto pt-3 text-sm text-muted-foreground">{h.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
