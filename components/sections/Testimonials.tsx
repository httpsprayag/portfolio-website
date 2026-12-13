"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/constants/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    function onSelect() {
      setSelectedIndex(emblaApi!.selectedScrollSnap());
    }
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section id="testimonials" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="What it's like to work together."
          align="center"
          className="mx-auto"
        />

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="min-w-0 flex-[0_0_100%] px-2">
                <div className="rounded-3xl glass p-8 text-center sm:p-12">
                  <Quote className="mx-auto size-8 text-accent/50" />
                  <p className="mt-6 text-balance font-display text-xl font-medium leading-snug text-foreground sm:text-2xl">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p className="mt-6 font-mono text-sm text-muted">
                    {t.name} <span className="text-muted-2">· {t.role}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous testimonial"
            className="grid size-10 place-items-center rounded-full ring-1 ring-white/10 text-muted transition-colors hover:text-foreground"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => emblaApi?.scrollTo(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === selectedIndex ? "w-6 bg-primary" : "w-1.5 bg-white/15"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next testimonial"
            className="grid size-10 place-items-center rounded-full ring-1 ring-white/10 text-muted transition-colors hover:text-foreground"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
