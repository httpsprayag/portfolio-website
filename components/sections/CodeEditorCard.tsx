"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/constants/profile";
import { useTypewriter } from "@/hooks/useTypewriter";

const WINDOW_DOTS = [
  { color: "#ff5f57" },
  { color: "#febc2e" },
  { color: "#28c840" },
];

export function CodeEditorCard() {
  const role = useTypewriter({ words: [...PROFILE.taglineRoles] });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: -1.5 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
      whileHover={{ rotate: 0, scale: 1.01 }}
      className="relative mx-auto w-full max-w-[480px]"
    >
      {/* Ambient glow behind the card */}
      <div
        aria-hidden
        className="absolute -inset-10 -z-10 rounded-[2rem] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(99,102,241,0.35), rgba(139,92,246,0.18), transparent)",
        }}
      />

      <div className="overflow-hidden rounded-2xl glass-strong shadow-2xl">
        {/* Window chrome */}
        <div className="flex items-center gap-4 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <div className="flex gap-2">
            {WINDOW_DOTS.map((dot) => (
              <span
                key={dot.color}
                className="size-2.5 rounded-full"
                style={{ backgroundColor: dot.color }}
              />
            ))}
          </div>
          <span className="font-mono text-[11px] text-muted-2">developer.ts</span>
        </div>

        {/* Code body */}
        <div className="space-y-1 px-5 py-6 font-mono text-[13px] leading-7 sm:text-sm">
          <CodeLine>
            <Kw>const</Kw> <Var>developer</Var> <Op>=</Op> <Punc>{"{"}</Punc>
          </CodeLine>
          <CodeLine indent={1}>
            <Prop>name</Prop>
            <Punc>:</Punc> <Str>&quot;{PROFILE.name}&quot;</Str>
            <Punc>,</Punc>
          </CodeLine>
          <CodeLine indent={1}>
            <Prop>role</Prop>
            <Punc>:</Punc> <Str>&quot;{role}</Str>
            <span className="animate-blink text-accent">▍</span>
            <Str>&quot;</Str>
            <Punc>,</Punc>
          </CodeLine>
          <CodeLine indent={1}>
            <Prop>experience</Prop>
            <Punc>:</Punc> <Punc>{"{"}</Punc>
          </CodeLine>
          <CodeLine indent={2}>
            <Prop>frontend</Prop>
            <Punc>:</Punc> <Num>{PROFILE.experienceSummary.frontendYears}</Num>
            <Punc>,</Punc>
          </CodeLine>
          <CodeLine indent={2}>
            <Prop>mern</Prop>
            <Punc>:</Punc> <Num>{PROFILE.experienceSummary.mernYears}</Num>
          </CodeLine>
          <CodeLine indent={1}>
            <Punc>{"}"}</Punc>
            <Punc>,</Punc>
          </CodeLine>
          <CodeLine indent={1}>
            <Prop>stack</Prop>
            <Punc>:</Punc> <Punc>[</Punc>
            <Str>&quot;React&quot;</Str>
            <Punc>,</Punc> <Str>&quot;Next.js&quot;</Str>
            <Punc>,</Punc> <Str>&quot;Node&quot;</Str>
            <Punc>,</Punc> <Str>&quot;MongoDB&quot;</Str>
            <Punc>]</Punc>
            <Punc>,</Punc>
          </CodeLine>
          <CodeLine indent={1}>
            <Prop>available</Prop>
            <Punc>:</Punc> <Kw>true</Kw>
          </CodeLine>
          <CodeLine>
            <Punc>{"}"}</Punc>
            <Punc>;</Punc>
          </CodeLine>
        </div>
      </div>

      {/* Floating stat badges */}
      <motion.div
        initial={{ opacity: 0, x: -12, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        className="absolute -left-6 -bottom-6 animate-float rounded-xl glass-strong px-4 py-3 shadow-xl sm:-left-10"
      >
        <p className="font-display text-lg font-semibold text-foreground">3.5+ yrs</p>
        <p className="font-mono text-[10px] text-muted">Frontend Dev</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 12, y: -12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 1.05, duration: 0.7 }}
        style={{ animationDelay: "1.2s" }}
        className="absolute -right-4 -top-6 animate-float rounded-xl glass-strong px-4 py-3 shadow-xl sm:-right-8"
      >
        <p className="font-display text-lg font-semibold text-foreground">1.5+ yrs</p>
        <p className="font-mono text-[10px] text-muted">MERN Stack</p>
      </motion.div>
    </motion.div>
  );
}

function CodeLine({
  children,
  indent = 0,
}: {
  children: ReactNode;
  indent?: number;
}) {
  return (
    <div style={{ paddingLeft: `${indent * 1.25}rem` }} className="whitespace-pre">
      {children}
    </div>
  );
}

const Kw = ({ children }: { children: ReactNode }) => (
  <span className="text-secondary">{children}</span>
);
const Var = ({ children }: { children: ReactNode }) => (
  <span className="text-foreground">{children}</span>
);
const Prop = ({ children }: { children: ReactNode }) => (
  <span className="text-primary">{children}</span>
);
const Str = ({ children }: { children: ReactNode }) => (
  <span className="text-accent">{children}</span>
);
const Num = ({ children }: { children: ReactNode }) => (
  <span className="text-orange-300">{children}</span>
);
const Op = ({ children }: { children: ReactNode }) => (
  <span className="text-muted">{children}</span>
);
const Punc = ({ children }: { children: ReactNode }) => (
  <span className="text-muted-2">{children}</span>
);
