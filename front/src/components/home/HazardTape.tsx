// Cinta de peligro con texto desplazándose (marquesina).
import { useRef } from "react";
import { BiohazardIcon } from "./BiohazardIcon";
import { usePauseOffscreen } from "./usePauseOffscreen";
import { cn } from "@/lib/utils";

type Props = {
  words?: string[];
  className?: string;
  tilt?: "left" | "right" | "none";
};

const DEFAULT_WORDS = [
  "LEAVE HUMANITY BEHIND",
  "MUTANT BUNKER",
  "MUTANT ARSENAL",
  "FUERZA",
  "DISCIPLINA",
  "COCHABAMBA",
];

export function HazardStripe({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);
  return <div ref={ref} aria-hidden className={cn("hazard-stripes h-2 w-full", className)} />;
}

export function HazardTape({ words = DEFAULT_WORDS, className, tilt = "none" }: Props) {
  const items = [...words, ...words];
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);
  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "relative z-20 overflow-hidden border-y-4 border-black bg-primary py-3 shadow-[0_0_40px_hsl(48_100%_55%/0.35)]",
        tilt === "left" && "-rotate-2 scale-105",
        tilt === "right" && "rotate-2 scale-105",
        className,
      )}
    >
      <div className="flex w-max animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {items.map((w, i) => (
              <span
                key={`${dup}-${i}`}
                className="font-display flex items-center gap-6 px-6 text-xl uppercase text-black sm:text-2xl"
              >
                {w}
                <BiohazardIcon className="h-6 w-6 text-black" title="" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
