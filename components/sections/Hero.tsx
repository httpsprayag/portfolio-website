"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, Code2 } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { PROFILE } from "@/constants/profile";
import { CodeEditorCard } from "./CodeEditorCard";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const SOCIALS = [
  { label: "GitHub", href: PROFILE.socials.github, icon: Github },
  { label: "LinkedIn", href: PROFILE.socials.linkedin, icon: Linkedin },
  { label: "LeetCode", href: PROFILE.socials.leetcode, icon: SiLeetcode },
  { label: "Email", href: PROFILE.socials.email, icon: Mail },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      {/* Background layers */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 grid-overlay opacity-40" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(60% 50% at 15% 10%, rgba(99,102,241,0.22), transparent 60%), radial-gradient(50% 45% at 90% 30%, rgba(6,182,212,0.16), transparent 60%), radial-gradient(55% 55% at 50% 100%, rgba(139,92,246,0.16), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(5,8,22,0.4) 70%, var(--color-background) 100%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-xs text-muted"
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
            </span>
            Open to new opportunities
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-[13vw] font-semibold leading-[0.95] tracking-tight sm:text-6xl lg:text-[4.2rem]"
          >
            Building interfaces
            <br />
            people <span className="text-gradient">trust &amp; enjoy.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-lg text-base text-muted sm:text-lg">
            I&apos;m {PROFILE.name}, a {PROFILE.role.toLowerCase()} based in {PROFILE.location}.
            {" "}I turn product ideas into fast, accessible, production-grade React and Next.js
            applications — with the backend to match.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumeUrl}
              download
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 font-mono text-sm font-medium text-background transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <Download className="size-4 transition-transform group-hover:-translate-y-0.5" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full glass-strong px-6 py-3.5 font-mono text-sm font-medium text-foreground transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <Code2 className="size-4" />
              Contact Me
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex items-center gap-3">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="grid size-10 place-items-center rounded-full ring-1 ring-white/10 text-muted transition-colors hover:text-foreground hover:ring-white/25"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <div className="hidden lg:block">
          <CodeEditorCard />
        </div>
      </div>

      {/* Mobile-only editor, below the fold copy so text reads first */}
      <div className="mt-4 px-6 lg:hidden">
        <CodeEditorCard />
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted sm:flex"
      >
        <span className="font-mono text-[10px] tracking-widest">SCROLL</span>
        <ArrowDown className="size-4 animate-bounce" />
      </motion.a>
    </section>
  );
}
