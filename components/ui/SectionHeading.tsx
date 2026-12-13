import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-14", align === "center" && "text-center", className)}>
      <div
        className={cn(
          "mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent",
          align === "center" && "justify-center"
        )}
      >
        <span className="h-px w-6 bg-accent/60" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-xl text-muted",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
