"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Award } from "lucide-react";
import { ACHIEVEMENTS } from "@/constants/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CERT_PLACEHOLDERS = [
  "Add a certification",
  "Add a certification",
  "Add a certification",
];

export function Achievements() {
  return (
    <section id="achievements" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Achievements"
          title="Numbers that back up the story."
          align="center"
          className="mx-auto"
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl glass p-6 text-center"
            >
              <p className="font-display text-3xl font-semibold text-gradient sm:text-4xl">
                <CountUp end={a.value} duration={2} decimals={a.value % 1 !== 0 ? 1 : 0} enableScrollSpy scrollSpyOnce />
                {a.suffix ?? ""}
              </p>
              <p className="mt-2 font-mono text-[11px] leading-snug text-muted-2">{a.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Certificates placeholder */}
        <div className="mt-14">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-widest text-muted-2">
            Certifications
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {CERT_PLACEHOLDERS.map((label, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-2xl border border-dashed border-white/15 p-5 text-muted-2"
              >
                <Award className="size-5 shrink-0" />
                <span className="font-mono text-xs">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
