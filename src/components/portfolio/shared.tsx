import { motion } from "framer-motion";
import { Download } from "lucide-react";
import type { ReactNode } from "react";
import { toast } from "sonner";

import { profile } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string | undefined;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan">
            <span className="h-px w-8 bg-gradient-brand" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-foreground/90",
        className,
      )}
    >
      {children}
    </span>
  );
}

const resumeBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring cursor-pointer";
const resumeVariants = {
  outline:
    "border border-primary/50 bg-primary/10 text-foreground hover:border-primary hover:bg-primary/20 hover:shadow-glow",
  solid: "bg-gradient-brand text-primary-foreground hover:shadow-glow hover:brightness-110",
};
const resumeSizes = { sm: "h-10 px-4 text-sm", lg: "h-12 px-6 text-sm sm:text-base" };

export function ResumeButton({
  variant = "outline",
  size = "lg",
  label = "Download Resume",
  className,
}: {
  variant?: keyof typeof resumeVariants;
  size?: keyof typeof resumeSizes;
  label?: string;
  className?: string;
}) {
  const classes = cn(resumeBase, resumeVariants[variant], resumeSizes[size], className);
  const content = (
    <>
      <Download className="size-4" aria-hidden="true" />
      {label}
    </>
  );
  if (profile.resumeUrl) {
    return (
      <a href={profile.resumeUrl} download="Dasari-Teja-Sri-Resume.pdf" className={classes}>
        {content}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={classes}
      onClick={() =>
        toast.info("Resume is being added", {
          description: `Until then, request it at ${profile.email}.`,
        })
      }
    >
      {content}
    </button>
  );
}
