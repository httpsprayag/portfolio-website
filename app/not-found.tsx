"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 grid-overlay opacity-30"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 40%, rgba(99,102,241,0.18), transparent 70%)",
        }}
      />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-display text-[7rem] font-semibold leading-none text-gradient sm:text-[9rem]"
      >
        404
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-4 max-w-md space-y-2 font-mono"
      >
        <p className="text-lg text-foreground">
          <span className="text-secondary">throw</span> new{" "}
          <span className="text-primary">RouteNotFoundError</span>
          <span className="text-muted-2">(</span>
          <span className="text-accent">&quot;This page doesn&apos;t exist&quot;</span>
          <span className="text-muted-2">);</span>
        </p>
        <p className="text-sm text-muted">
          The page you&apos;re looking for was moved, renamed, or never existed.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 font-mono text-sm font-medium text-background transition-transform hover:scale-[1.03]"
        >
          <Home className="size-4" />
          Back to home
        </Link>
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 rounded-full glass-strong px-6 py-3.5 font-mono text-sm font-medium text-foreground transition-transform hover:scale-[1.03]"
        >
          <ArrowLeft className="size-4" />
          Go back
        </button>
      </motion.div>
    </main>
  );
}
