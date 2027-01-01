import {
  BookOpenCheck,
  Boxes,
  BrainCircuit,
  Clock,
  Code2,
  Database,
  Globe,
  Layers,
  Lightbulb,
  MessageSquareText,
  Network,
  RefreshCw,
  Shuffle,
  Sigma,
  Sparkles,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";
import type { ComponentType } from "react";
import { FaJava } from "react-icons/fa";
import {
  SiC,
  SiCss,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiKeras,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiStreamlit,
  SiTensorflow,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

import { Reveal, Section } from "./shared";

type Icon = ComponentType<{ className?: string }>;
type Category = {
  title: string;
  icon: Icon;
  wide?: boolean;
  skills: { name: string; icon: Icon }[];
};

const categories: Category[] = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      { name: "C", icon: SiC },
      { name: "Python", icon: SiPython },
      { name: "Java (Basic)", icon: FaJava },
    ],
  },
  {
    title: "Web Technologies",
    icon: Globe,
    skills: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React.js", icon: SiReact },
    ],
  },
  { title: "Database", icon: Database, skills: [{ name: "SQL", icon: Database }] },
  {
    title: "Core Concepts",
    icon: Layers,
    skills: [
      { name: "Object-Oriented Programming (OOP)", icon: Boxes },
      { name: "Software Development Life Cycle (SDLC)", icon: Workflow },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: [
      { name: "Visual Studio Code", icon: VscVscode },
      { name: "Git", icon: SiGit },
    ],
  },
  {
    title: "AI, ML & Data Science Technologies",
    icon: BrainCircuit,
    wide: true,
    skills: [
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "Keras", icon: SiKeras },
      { name: "Scikit-learn", icon: SiScikitlearn },
      { name: "Natural Language Processing (NLP)", icon: MessageSquareText },
      { name: "TF-IDF", icon: Sigma },
      { name: "LSTM", icon: Network },
      { name: "NMF", icon: Boxes },
      { name: "Streamlit", icon: SiStreamlit },
    ],
  },
  {
    title: "Soft Skills",
    icon: Sparkles,
    wide: true,
    skills: [
      { name: "Problem Solving", icon: Lightbulb },
      { name: "Teamwork", icon: Users },
      { name: "Time Management", icon: Clock },
      { name: "Flexibility", icon: Shuffle },
      { name: "Adaptability", icon: RefreshCw },
      { name: "Willingness to Learn", icon: BookOpenCheck },
    ],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="What I work with"
      title="Technical Skills"
      description="The languages, tools and technologies I've learned and applied through coursework, projects and internships."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => (
          <Reveal
            key={c.title}
            delay={(i % 3) * 0.08}
            className={c.wide ? "md:col-span-2 lg:col-span-3" : undefined}
          >
            <div className="glass glass-hover group h-full rounded-2xl p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-soft text-cyan">
                  <c.icon className="size-5" />
                </span>
                <h3 className="min-w-0 font-display text-lg font-semibold text-foreground">
                  {c.title}
                </h3>
              </div>
              <span
                className="mb-5 block h-px w-12 bg-gradient-brand transition-all duration-500 group-hover:w-full"
                aria-hidden="true"
              />
              <ul className="flex flex-wrap gap-2.5">
                {c.skills.map((s) => (
                  <li
                    key={s.name}
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/50 px-3.5 py-2 text-sm font-medium text-foreground/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/15 hover:text-foreground"
                  >
                    <s.icon className="size-4 shrink-0 text-cyan" />
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
