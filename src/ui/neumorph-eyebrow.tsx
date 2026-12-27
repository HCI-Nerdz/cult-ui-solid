import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const eyebrowVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-colors",
  {
    variants: {
      intent: {
        primary:
          "border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))] shadow-soft-sm",
        secondary:
          "border-[hsl(var(--accent-signal,var(--border)))]/35 bg-[hsl(var(--accent-signal,var(--muted)))]/10 text-[hsl(var(--accent-signal,var(--foreground)))]",
        warm:
          "border-[hsl(var(--accent-warm,var(--border)))]/35 bg-[hsl(var(--accent-warm,var(--muted)))]/10 text-[hsl(var(--accent-warm,var(--foreground)))]",
      },
    },
    defaultVariants: {
      intent: "primary",
    },
  },
);

export interface NeumorphEyebrowProps
  extends VariantProps<typeof eyebrowVariants>,
    JSX.HTMLAttributes<HTMLSpanElement> {
  class?: string;
  children?: JSX.Element;
}

export function NeumorphEyebrow(props: NeumorphEyebrowProps) {
  const rest = omit(props, "intent", "class", "children");
  return (
    <span class={cn(eyebrowVariants({ intent: props.intent }), props.class)} {...rest}>
      {props.children}
    </span>
  );
}

export default NeumorphEyebrow;
