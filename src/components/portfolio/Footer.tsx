import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";

import { navItems, profile } from "@/lib/portfolio-data";

const socialClass =
  "flex size-11 items-center justify-center rounded-full border border-border bg-secondary/50 text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-cyan";

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-12 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 text-center">
        <a
          href="#home"
          aria-label="Back to top of page"
          className="flex size-12 items-center justify-center rounded-xl bg-gradient-brand font-display text-base font-bold text-primary-foreground shadow-glow"
        >
          TS
        </a>
        <p className="max-w-md font-display text-lg text-foreground">"{profile.tagline}"</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition-colors hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex gap-3">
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
        </div>
        <p className="text-sm text-muted-foreground">© 2026 {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 left-6 z-30 flex size-12 cursor-pointer items-center justify-center rounded-full bg-gradient-brand text-primary-foreground shadow-glow transition-[filter] hover:brightness-110 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowUp className="size-5" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
