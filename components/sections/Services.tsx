"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layers3, Gauge, type LucideIcon } from "lucide-react";
import { SERVICES } from "@/constants/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICONS: LucideIcon[] = [Code2, Database, Layers3, Gauge];

export function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="How I can help your team ship."
          description="Whether it's a single hard problem or full ownership of a surface area."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[i % ICONS.length] ?? Code2;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-2xl glass p-7 transition-colors hover:bg-white/[0.045]"
              >
                <div className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.deliverables.map((d) => (
                    <li
                      key={d}
                      className="rounded-full bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-muted"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
