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
        "relative overflow-hidden rounded-[24px] bg-[hsl(var(--border))]/75 p-[1.5px] shadow-soft",
        props.class,
      )}
    >
      {/* True perimeter-hugging comet via CSS offset-path (uniform arc along any card ratio) */}
      <div
        aria-hidden="true"
        class="cult-beam-comet pointer-events-none absolute top-0 left-0 h-[36px] w-[144px] opacity-75"
        style={{
          "offset-path": "inset(0 round 24px)",
          "--cult-beam-duration": `${props.durationSec ?? 9}s`,
          background: `radial-gradient(ellipse 50% 50% at 72% 50%, color-mix(in srgb, ${beamColor()} 95%, white) 0%, ${beamColor()} 38%, transparent 74%)`,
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
