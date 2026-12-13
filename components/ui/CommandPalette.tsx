"use client";

import { useEffect, useState, useCallback } from "react";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  Sun,
  Moon,
  ArrowRight,
  Copy,
} from "lucide-react";
import { NAV_LINKS } from "@/constants/nav";
import { PROFILE } from "@/constants/profile";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const runAndClose = useCallback((fn: () => void) => {
    fn();
    setOpen(false);
  }, []);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden items-center gap-2 rounded-full px-3 py-2 font-mono text-xs text-muted ring-1 ring-white/10 transition-colors hover:text-foreground hover:ring-white/25 md:inline-flex"
      >
        Search
        <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px]">
          ⌘K
        </kbd>
      </button>
    );
  }

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command palette"
      className="fixed inset-0 z-[70]"
    >
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <div className="fixed left-1/2 top-24 z-[71] w-[92vw] max-w-lg -translate-x-1/2 overflow-hidden rounded-2xl glass-strong shadow-2xl">
        <Command.Input
          autoFocus
          placeholder="Jump to a section, or run a command…"
          className="w-full border-b border-white/10 bg-transparent px-5 py-4 font-mono text-sm text-foreground outline-none placeholder:text-muted-2"
        />
        <Command.List className="max-h-[60vh] overflow-y-auto p-2">
          <Command.Empty className="px-4 py-6 text-center font-mono text-sm text-muted">
            No results found.
          </Command.Empty>

          <Command.Group heading="Navigate" className="px-2 pt-2 font-mono text-[11px] uppercase tracking-widest text-muted-2 [&_[cmdk-group-heading]]:mb-1 [&_[cmdk-group-heading]]:px-2">
            {NAV_LINKS.map((link) => (
              <Command.Item
                key={link.id}
                onSelect={() =>
                  runAndClose(() => {
                    document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
                  })
                }
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-white/[0.06]"
              >
                <span>{link.label}</span>
                <ArrowRight className="size-3.5 text-muted-2" />
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Actions" className="px-2 pt-3 font-mono text-[11px] uppercase tracking-widest text-muted-2 [&_[cmdk-group-heading]]:mb-1 [&_[cmdk-group-heading]]:px-2">
            <Command.Item
              onSelect={() =>
                runAndClose(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))
              }
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-white/[0.06]"
            >
              {resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
              Toggle theme
            </Command.Item>
            <Command.Item
              onSelect={() =>
                runAndClose(() => {
                  navigator.clipboard.writeText(PROFILE.email);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                })
              }
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-white/[0.06]"
            >
              <Copy className="size-4" />
              {copied ? "Copied!" : "Copy email address"}
            </Command.Item>
            <Command.Item
              onSelect={() => runAndClose(() => window.open(PROFILE.resumeUrl, "_blank"))}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-white/[0.06]"
            >
              <Download className="size-4" />
              Download resume
            </Command.Item>
            <Command.Item
              onSelect={() => runAndClose(() => window.open(PROFILE.socials.github, "_blank"))}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-white/[0.06]"
            >
              <Github className="size-4" />
              Open GitHub profile
            </Command.Item>
            <Command.Item
              onSelect={() => runAndClose(() => window.open(PROFILE.socials.linkedin, "_blank"))}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-white/[0.06]"
            >
              <Linkedin className="size-4" />
              Open LinkedIn profile
            </Command.Item>
            <Command.Item
              onSelect={() => runAndClose(() => (window.location.href = PROFILE.socials.email))}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-white/[0.06]"
            >
              <Mail className="size-4" />
              Send an email
            </Command.Item>
          </Command.Group>
        </Command.List>
      </div>
    </Command.Dialog>
  );
}
