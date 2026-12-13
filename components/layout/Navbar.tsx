"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/constants/nav";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MusicToggle } from "@/components/ui/MusicToggle";
import { CommandPalette } from "@/components/ui/CommandPalette";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(NAV_LINKS.map((l) => l.id));
  const progress = useScrollProgress();

  return (
    <>
      {/* Scroll progress indicator */}
      <div className="fixed top-0 left-0 right-0 z-60 h-0.5 bg-transparent">
        <motion.div
          className="h-full bg-linear-to-r from-primary via-secondary to-accent origin-left"
          style={{ scaleX: progress }}
        />
      </div>

      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl glass-strong px-4 py-3 sm:px-6"
        >
          <a
            href="#home"
            className="font-display text-sm font-semibold tracking-tight text-foreground"
          >
            <span className="text-gradient">PB</span>
            <span className="ml-2 hidden text-muted sm:inline">/ Prayag Bhimani</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 xl:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-3 py-2 font-mono text-[12.5px] transition-colors",
                    activeId === link.id
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {activeId === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.06] ring-1 ring-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 min-w-60">
            <CommandPalette />
            <ThemeToggle />
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full bg-foreground px-4 py-2 font-mono text-[13px] font-medium text-background transition-transform hover:scale-[1.03] sm:flex"
            >
              Contact
              <ArrowUpRight className="size-3.5" />
            </a>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid size-9 place-items-center rounded-full ring-1 ring-white/10 text-foreground xl:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-4 top-20 z-40 rounded-2xl glass-strong p-4 xl:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-xl px-4 py-3 font-mono text-sm",
                      activeId === link?.id
                        ? "bg-white/6 text-foreground"
                        : "text-muted"
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
