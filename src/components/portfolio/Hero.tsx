import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { useRef } from "react";

import { profile } from "@/lib/portfolio-data";

import { ResumeButton } from "./shared";

// Fixed positions keep server and browser output identical.
const particles = [
  { left: "6%", top: "22%", size: 4, delay: "0s" },
  { left: "14%", top: "68%", size: 6, delay: "1.2s" },
  { left: "24%", top: "38%", size: 3, delay: "2.4s" },
  { left: "33%", top: "82%", size: 5, delay: "0.6s" },
  { left: "45%", top: "14%", size: 4, delay: "3.1s" },
  { left: "56%", top: "74%", size: 3, delay: "1.8s" },
  { left: "64%", top: "28%", size: 6, delay: "4.2s" },
  { left: "73%", top: "88%", size: 4, delay: "2.9s" },
  { left: "82%", top: "18%", size: 3, delay: "0.9s" },
  { left: "90%", top: "58%", size: 5, delay: "3.6s" },
  { left: "95%", top: "34%", size: 3, delay: "5s" },
  { left: "39%", top: "56%", size: 3, delay: "4.6s" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const socialClass =
  "flex size-12 items-center justify-center rounded-full border border-border bg-secondary/50 text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-cyan hover:shadow-glow focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const orbSlow = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const orbFast = useTransform(scrollYProgress, [0, 1], [0, -180]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-svh items-center overflow-hidden px-5 pb-24 pt-28 sm:px-8"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-grid" />
        <motion.div style={{ y: orbSlow }} className="absolute -left-32 -top-24">
          <div className="size-[28rem] rounded-full bg-primary/30 blur-[120px] animate-drift" />
        </motion.div>
        <motion.div style={{ y: orbFast }} className="absolute -right-32 top-1/3">
          <div
            className="size-[26rem] rounded-full bg-violet/30 blur-[120px] animate-drift"
            style={{ animationDelay: "-6s" }}
          />
        </motion.div>
        <motion.div style={{ y: orbSlow }} className="absolute bottom-0 left-1/3">
          <div
            className="size-72 rounded-full bg-cyan/20 blur-[110px] animate-drift"
            style={{ animationDelay: "-11s" }}
          />
        </motion.div>
        {particles.map((p) => (
          <span
            key={`${p.left}-${p.top}`}
            className="absolute rounded-full bg-cyan/70 animate-float"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <motion.div variants={container} initial="hidden" animate="show" className="min-w-0">
          <motion.p
            variants={item}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur-md"
          >
            <span className="size-2 rounded-full bg-cyan shadow-glow" aria-hidden="true" />
            Hi, I'm
          </motion.p>
          <motion.h1
            variants={item}
            className="font-display text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            <span className="text-foreground">DASARI</span>{" "}
            <span className="text-gradient animate-gradient">TEJA SRI</span>
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-5 font-display text-lg font-semibold text-foreground/90 sm:text-xl"
          >
            {profile.title}
          </motion.p>

          <motion.ul
            aria-label="Professional interests"
            className="mt-5 flex flex-wrap gap-2"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.18, delayChildren: 0.9 } },
            }}
          >
            {profile.interests.map((interest) => (
              <motion.li
                key={interest}
                variants={{
                  hidden: { opacity: 0, scale: 0.8, y: 10 },
                  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.45 } },
                }}
                className="rounded-full border border-primary/35 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-foreground sm:text-sm"
              >
                {interest}
              </motion.li>
            ))}
          </motion.ul>

          <motion.p
            variants={item}
            className="mt-7 border-l-2 border-cyan pl-4 font-display text-lg italic text-foreground sm:text-xl"
          >
            "{profile.tagline}"
          </motion.p>
          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#projects"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 text-sm font-semibold text-primary-foreground shadow-glow transition-all duration-300 hover:brightness-110 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:text-base"
            >
              Explore My Work
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <ResumeButton />
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className={socialClass}
            >
              <Linkedin className="size-5" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className={socialClass}
            >
              <Github className="size-5" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Send an email" className={socialClass}>
              <Mail className="size-5" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm"
        >
          <div
            className="absolute -inset-6 rounded-full bg-gradient-brand opacity-30 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative aspect-square rounded-full bg-gradient-brand p-[3px] animate-gradient">
            <div className="flex size-full items-center justify-center overflow-hidden rounded-full bg-background">
              {profile.photoUrl ? (
                <img
                  src={profile.photoUrl}
                  alt="Portrait of Dasari Teja Sri"
                  className="size-full object-cover"
                  fetchPriority="high"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Dasari Teja Sri monogram"
                  className="flex size-full items-center justify-center bg-gradient-soft"
                >
                  <span className="text-gradient font-display text-7xl font-extrabold sm:text-8xl">
                    TS
                  </span>
                </div>
              )}
            </div>
          </div>
          <div className="glass absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium text-foreground sm:text-sm">
            <MapPin className="size-4 shrink-0 text-cyan" aria-hidden="true" />
            Tanuku, Andhra Pradesh
          </div>
          <div className="glass absolute -right-2 top-6 rounded-2xl px-4 py-2 text-center sm:-right-6">
            <p className="font-display text-lg font-bold text-foreground">9.28</p>
            <p className="text-[0.7rem] uppercase tracking-wider text-muted-foreground">CGPA</p>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
      >
        Scroll
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="size-5 text-cyan" />
        </motion.span>
      </a>
    </section>
  );
}
