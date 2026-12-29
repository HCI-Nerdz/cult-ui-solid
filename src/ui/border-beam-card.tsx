import type { JSX } from "@solidjs/web";
import { cn } from "../lib/utils";
import { OrganicPerimeterBeam } from "./organic-perimeter-beam";

export interface BorderBeamCardProps {
  class?: string;
  innerClass?: string;
  durationSec?: number;
  tone?: "signal" | "warm";
  active?: boolean;
  children?: JSX.Element;
}

/**
 * Concentric rounded card shell with an unclipped Google-style organic
 * perimeter edge light (`overflow-visible` so optical bloom never clips).
 */
export function BorderBeamCard(props: BorderBeamCardProps) {
  const beamColor = () =>
    props.tone === "warm"
      ? "hsl(var(--accent-warm, 24 85% 50%))"
      : "hsl(var(--accent-signal, 186 64% 38%))";

  return (
    <div
      class={cn(
        "relative w-full overflow-visible rounded-[24px] bg-[hsl(var(--border))]/75 p-px",
        "shadow-[0_1px_0_rgba(0,0,0,0.04),0_1px_2px_-0.5px_rgba(0,0,0,0.07)]",
        "dark:shadow-[0_1px_0_rgba(255,255,255,0.06),0_1px_2px_-0.5px_rgba(0,0,0,0.45)]",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
        "dark:before:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
        props.class,
      )}
    >
      <div
        class={cn(
          "relative z-10 h-full w-full rounded-[23px] bg-[hsl(var(--card))] p-5 sm:p-6",
          props.innerClass,
        )}
      >
        {props.children}
      </div>
      <OrganicPerimeterBeam
        radius={24}
        durationSec={props.durationSec ?? 8.5}
        color={beamColor()}
        strokeWidth={1.7}
        inset={0.75}
        active={props.active}
        class="z-20"
      />
    </div>
  );
}

export default BorderBeamCard;
