import { TECH_MARQUEE } from "@/constants/profile";

export function TechMarquee() {
  const row = [...TECH_MARQUEE, ...TECH_MARQUEE];

  return (
    <div className="relative border-y border-white/5 bg-white/[0.015] py-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
      />
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="font-display text-xl font-medium text-muted-2 sm:text-2xl"
          >
            {tech}
            <span className="ml-10 text-accent/40">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
