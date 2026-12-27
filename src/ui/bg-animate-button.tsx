import type { JSX, ValidComponent } from "@solidjs/web";
import { omit } from "solid-js";
import * as ButtonPrimitive from "@kobalte/core/button";
import type { PolymorphicProps } from "@kobalte/core/polymorphic";
import { cn } from "../lib/utils";

export type BgAnimateButtonProps<T extends ValidComponent = "button"> =
  ButtonPrimitive.ButtonRootProps<T> & {
    class?: string;
    children?: JSX.Element;
    gradient?: "signal" | "warm" | "ink";
  };

export function BgAnimateButton<T extends ValidComponent = "button">(
  props: PolymorphicProps<T, BgAnimateButtonProps<T>>,
) {
  const rest = omit(props as BgAnimateButtonProps, "class", "children", "gradient");
  const beamBg = () =>
    props.gradient === "warm"
      ? "conic-gradient(from 0deg, transparent 0deg, hsl(var(--accent-warm, 24 85% 50%)) 50deg, transparent 120deg)"
      : props.gradient === "ink"
        ? "conic-gradient(from 0deg, transparent 0deg, hsl(var(--foreground)) 50deg, transparent 120deg)"
        : "conic-gradient(from 0deg, transparent 0deg, hsl(var(--accent-signal, 186 64% 38%)) 50deg, transparent 120deg)";

  return (
    <ButtonPrimitive.Root
      class={cn(
        "group relative inline-flex min-h-10 overflow-hidden rounded-[12px] p-[1.5px]",
        "shadow-soft-sm transition-[transform,box-shadow] duration-150 hover:shadow-soft active:scale-[0.99] motion-reduce:active:scale-100",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
        props.class,
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        class="cult-beam-rotator pointer-events-none absolute top-1/2 left-1/2 h-[320%] w-[320%] opacity-70 transition-opacity duration-200 group-hover:opacity-100"
        style={{ background: beamBg(), "--cult-beam-duration": "6s" }}
      />
      <span class="relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-[10.5px] bg-[hsl(var(--card))] px-4 py-2 text-sm font-medium text-[hsl(var(--foreground))] transition-colors duration-150 group-hover:bg-[hsl(var(--muted))]/65">
        {props.children}
      </span>
    </ButtonPrimitive.Root>
  );
}

export default BgAnimateButton;
