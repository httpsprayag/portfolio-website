"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Sparkles } from "lucide-react";
import { PROFILE } from "@/constants/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const FACTS = [
  {
    icon: Sparkles,
    label: "Focus",
    value: "React, Next.js & the MERN stack",
  },
  {
    icon: MapPin,
    label: "Based in",
    value: PROFILE.location,
  },
  {
    icon: GraduationCap,
    label: "Experience",
    value: `${PROFILE.experienceSummary.frontendYears}+ yrs frontend, ${PROFILE.experienceSummary.mernYears}+ yrs MERN`,
  },
];

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About"
          title="I build the layer people actually touch."
          description="A closer look at how I work and what I care about when shipping product."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal delay={0.05} className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              I&apos;m {PROFILE.name}, a {PROFILE.role.toLowerCase()} working across the
              full product surface — from the pixel-level detail of a component to the
              API it talks to. My background starts in pure frontend craft and has grown
              into full MERN-stack ownership, so I&apos;m equally comfortable debating a
              CSS specificity issue and designing a REST endpoint.
            </p>
            <p>
              What I care about most is the gap between a design file and a production
              app that holds up: real data, slow networks, keyboard users, edge cases.
              I treat accessibility and performance as default requirements, not
              add-ons — a fast, usable interface is the actual deliverable, not the
              screenshot of it.
            </p>
            <p>
              Outside of shipped features, I spend time refining reusable component
              systems — the kind of internal library that makes the next feature take
              days instead of weeks.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid gap-4">
              {FACTS.map(({ icon: Icon, label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                  className="flex items-start gap-4 rounded-2xl glass p-5"
                >
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-2">
                      {label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground sm:text-base">
                      {value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
