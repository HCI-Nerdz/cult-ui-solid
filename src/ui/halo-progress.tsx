import * as Progress from "@kobalte/core/progress";
import { cn } from "../lib/utils";

export interface HaloProgressProps {
  label?: string;
  valueLabel?: string;
  value: number;
  min?: number;
  max?: number;
  tone?: "signal" | "warm" | "neutral";
  class?: string;
}

export function HaloProgress(props: HaloProgressProps) {
  const pct = () => {
    const min = props.min ?? 0;
    const max = props.max ?? 100;
    return Math.max(0, Math.min(100, ((props.value - min) / (max - min)) * 100));
  };

  const barBg = () =>
    props.tone === "warm"
      ? "linear-gradient(90deg, hsl(var(--accent-warm, 24 85% 50%)), hsl(36 92% 52%))"
      : props.tone === "neutral"
        ? "hsl(var(--foreground))"
        : "linear-gradient(90deg, hsl(var(--accent-signal, 186 64% 38%)), hsl(192 78% 48%))";

  return (
    <Progress.Root
      value={props.value}
      minValue={props.min ?? 0}
      maxValue={props.max ?? 100}
      class={cn("flex w-full flex-col gap-1.5", props.class)}
    >
      {(props.label || props.valueLabel) && (
        <div class="flex items-center justify-between gap-2 text-xs">
          <Progress.Label class="font-medium text-[hsl(var(--foreground))]">{props.label}</Progress.Label>
          <span class="font-mono tabular-nums text-[hsl(var(--muted-foreground))]">
            {props.valueLabel ?? `${Math.round(pct())}%`}
          </span>
        </div>
      )}
      <Progress.Track class="relative h-2.5 w-full overflow-hidden rounded-full border border-[hsl(var(--border))]/80 bg-[hsl(var(--muted))] shadow-soft-sm">
        <Progress.Fill
          class="h-full rounded-full transition-[width] duration-300 ease-out motion-reduce:transition-none"
          style={{ width: `${pct()}%`, background: barBg() }}
        />
      </Progress.Track>
    </Progress.Root>
  );
}

export default HaloProgress;
