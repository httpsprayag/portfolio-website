"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { SKILLS, type SkillCategory } from "@/constants/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<SkillCategory | "All"> = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
];

const ORBIT_ICONS: IconType[] = [SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNodedotjs, SiMongodb];

// Precomputed (not calculated at render time). Math.cos/Math.sin are not
// guaranteed bit-identical across JS engines by the ECMAScript spec, so
// computing these via trig at render time can make the server (Node) and
// the client (browser) emit a transform string that differs in the last
// floating-point digit — e.g. "132" vs "132.00000000000003". React then
// flags the resulting style attribute mismatch during hydration. Baking in
// the six evenly-spaced points as literal numbers removes that entirely.
const ORBIT_POSITIONS: Array<{ x: number; y: number }> = [
  { x: 132, y: 0 },
  { x: 66, y: 114.31 },
  { x: -66, y: 114.31 },
  { x: -132, y: 0 },
  { x: -66, y: -114.31 },
  { x: 66, y: -114.31 },
];

export function Skills() {
  const [active, setActive] = useState<SkillCategory | "All">("All");

  const filtered = useMemo(
    () => (active === "All" ? SKILLS : SKILLS.filter((s) => s.category === active)),
    [active]
  );

  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="The toolkit, honestly rated."
          description="Proficiency I'd actually stand behind in a technical interview — not a marketing slider."
        />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_320px]">
          <div>
            {/* Category filters */}
            <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter skills by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active === cat}
                  onClick={() => setActive(cat)}
                  className={cn(
                    "rounded-full px-4 py-2 font-mono text-xs transition-colors",
                    active === cat
                      ? "bg-foreground text-background"
                      : "glass text-muted hover:text-foreground"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Progress bars */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filtered.map((skill) => (
                  <motion.div
                    key={skill.name}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">{skill.name}</span>
                      <span className="font-mono text-xs text-muted-2">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                      />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Tech orbit — ambient, decorative, core stack only */}
          <div className="relative mx-auto hidden size-72 shrink-0 items-center justify-center lg:flex">
            <div className="absolute inset-0 rounded-full border border-white/5" />
            <div className="absolute inset-8 rounded-full border border-white/5" />
            <div className="absolute inset-16 rounded-full border border-white/5" />
            <div className="glass-strong grid size-16 place-items-center rounded-full font-display text-sm font-semibold text-gradient">
              Core
            </div>
            <div
              className="absolute inset-0 animate-[spin_28s_linear_infinite]"
              style={{ animationPlayState: "running" }}
            >
              {ORBIT_ICONS.map((Icon, i) => {
                const pos = ORBIT_POSITIONS[i] ?? { x: 0, y: 0 };
                return (
                  <div
                    key={i}
                    className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full glass text-foreground"
                    style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
                  >
                    <div className="animate-[spin_28s_linear_infinite_reverse]">
                      <Icon className="size-5" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}