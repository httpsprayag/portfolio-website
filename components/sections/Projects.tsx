"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { PROJECTS, type Project } from "@/constants/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectModal } from "./ProjectModal";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<Project["category"] | "All"> = ["All", "Full-Stack", "Dashboard", "Web"];

export function Projects() {
  const [active, setActive] = useState<Project["category"] | "All">("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active)),
    [active]
  );

  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work, shipped in production."
            description="A mix of full-stack builds, internal dashboards, and client-facing sites."
            className="mb-0"
          />
          <div className="mb-14 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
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
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {filtered.map((project, i) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => setSelected(project)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-2xl glass p-7 text-left transition-colors hover:bg-white/[0.045]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative flex items-start justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent">
                  <Layers className="size-3.5" />
                  {project.category}
                </span>
                <ArrowUpRight className="size-5 text-muted-2 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
              </div>

              <h3 className="relative mt-4 font-display text-xl font-semibold text-foreground">
                {project.title}
              </h3>
              <p className="relative mt-2.5 text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
