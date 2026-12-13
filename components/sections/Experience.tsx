"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { EXPERIENCE } from "@/constants/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="A timeline, not just a resume line."
          description="Three roles, one continuous thread: frontend craft that grew into full-stack ownership."
        />

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-[19px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-primary via-secondary to-transparent sm:block"
          />

          <ol className="space-y-10">
            {EXPERIENCE.map((entry, i) => (
              <motion.li
                key={entry.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-0 sm:pl-14"
              >
                <span className="absolute left-0 top-0 hidden size-10 place-items-center rounded-full glass-strong text-primary sm:grid">
                  <Briefcase className="size-4" />
                </span>

                <div className="rounded-2xl glass p-6 transition-colors hover:bg-white/[0.04] sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {entry.role}
                      <span className="text-muted"> · {entry.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-accent">{entry.duration}</span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-muted-2">{entry.location}</p>

                  <ul className="mt-4 space-y-2">
                    {entry.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5 text-sm text-muted sm:text-[15px]">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-secondary" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {entry.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
