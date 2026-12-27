import type { JSX } from "@solidjs/web";
import { cn } from "../lib/utils";

export interface HaloBadgeProps {
  class?: string;
  tone?: "default" | "accent" | "warm";
  children?: JSX.Element;
}

export function HaloBadge(props: HaloBadgeProps) {
  return (
    <span
      class={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide",
        "shadow-soft-sm backdrop-blur-sm",
        props.tone === "accent"
          ? "border-[hsl(var(--accent-signal,var(--border)))]/40 bg-[hsl(var(--accent-signal,var(--muted)))]/12 text-[hsl(var(--accent-signal,var(--foreground)))]"
          : props.tone === "warm"
            ? "border-[hsl(var(--accent-warm,var(--border)))]/40 bg-[hsl(var(--accent-warm,var(--muted)))]/12 text-[hsl(var(--accent-warm,var(--foreground)))]"
            : "border-[hsl(var(--border))] bg-[hsl(var(--card))]/90 text-[hsl(var(--muted-foreground))]",
        props.class,
      )}
    >
      {props.children}
    </span>
  );
}

export default HaloBadge;
