"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Layers } from "lucide-react";
import type { Project } from "@/constants/profile";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[80] grid place-items-end p-0 sm:place-items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-3xl glass-strong p-7 shadow-2xl sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 grid size-9 place-items-center rounded-full ring-1 ring-white/10 text-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>

            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
              <Layers className="size-3.5" />
              {project.category}
            </span>
            <h3
              id="project-modal-title"
              className="mt-3 font-display text-2xl font-semibold text-foreground"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {project.longDescription}
            </p>

            <div className="mt-6">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-muted-2">
                Highlights
              </p>
              <ul className="space-y-2">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-muted">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] text-muted-2">
              Repository and live links available on request — this project&apos;s codebase
              includes client-confidential work.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
