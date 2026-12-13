"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * A subtle ambient drone, synthesized entirely client-side via Web Audio.
 * Deliberately not wired to an external audio file: an <audio src> pointing
 * at a placeholder mp3 would silently 404 in production. This works out of
 * the box and can be swapped for a real track later (see comment below).
 */
export function MusicToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ oscillators: OscillatorNode[]; gain: GainNode } | null>(null);

  useEffect(() => {
    return () => {
      nodesRef.current?.oscillators.forEach((o) => o.stop());
      ctxRef.current?.close();
    };
  }, []);

  function start() {
    const AudioContextCtor =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioContextCtor();
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(ctx.destination);
    gain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 1.2);

    // Two detuned oscillators for a soft, non-fatiguing ambient pad.
    const freqs = [110, 164.81];
    const oscillators = freqs.map((freq) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      osc.connect(gain);
      osc.start();
      return osc;
    });

    ctxRef.current = ctx;
    nodesRef.current = { oscillators, gain };
    setOn(true);
  }

  function stop() {
    const ctx = ctxRef.current;
    const nodes = nodesRef.current;
    if (ctx && nodes) {
      nodes.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
      setTimeout(() => {
        nodes.oscillators.forEach((o) => o.stop());
        ctx.close();
      }, 450);
    }
    ctxRef.current = null;
    nodesRef.current = null;
    setOn(false);
  }

  return (
    <button
      type="button"
      onClick={() => (on ? stop() : start())}
      aria-label={on ? "Mute ambient sound" : "Play ambient sound"}
      aria-pressed={on}
      className="grid size-9 place-items-center rounded-full ring-1 ring-white/10 text-muted transition-colors hover:text-foreground hover:ring-white/25"
    >
      {on ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
    </button>
  );
}
