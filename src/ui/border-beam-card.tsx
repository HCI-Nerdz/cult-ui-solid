import type { JSX } from "@solidjs/web";
import { cn } from "../lib/utils";

export interface BorderBeamCardProps {
  class?: string;
  innerClass?: string;
  durationSec?: number;
  tone?: "signal" | "warm";
  children?: JSX.Element;
}

export function BorderBeamCard(props: BorderBeamCardProps) {
  const beamColor = () =>
    props.tone === "warm"
      ? "hsl(var(--accent-warm, 24 85% 50%))"
      : "hsl(var(--accent-signal, 186 64% 38%))";

  return (
    <div
      class={cn(
        "relative overflow-hidden rounded-[24px] p-[1.5px] shadow-soft",
        "bg-[hsl(var(--border))]/70",
        props.class,
      )}
    >
      <div
        aria-hidden="true"
        class="cult-beam-rotator pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[190%] opacity-60"
        style={{
          "--cult-beam-duration": `${props.durationSec ?? 11}s`,
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 275deg, ${beamColor()} 325deg, transparent 360deg)`,
        }}
      />
      <div
        class={cn(
          "relative z-10 h-full w-full rounded-[22.5px] bg-[hsl(var(--card))] p-5 sm:p-6",
          props.innerClass,
        )}
      >
        {props.children}
      </div>
    </div>
  );
}

export default BorderBeamCard;
