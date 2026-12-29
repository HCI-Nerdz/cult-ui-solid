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
  const beamColor = () =>
    props.gradient === "warm"
      ? "hsl(var(--accent-warm, 24 85% 50%))"
      : props.gradient === "ink"
        ? "hsl(var(--foreground))"
        : "hsl(var(--accent-signal, 186 64% 38%))";

  return (
    <ButtonPrimitive.Root
      class={cn(
        "group relative inline-flex min-h-10 cursor-pointer overflow-hidden rounded-[12px] bg-[hsl(var(--border))]/80 p-[1.5px]",
        "shadow-soft-sm transition-[transform,box-shadow] duration-150 hover:shadow-soft active:scale-[0.99] motion-reduce:active:scale-100",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
        props.class,
      )}
      {...rest}
    >
      {/* True perimeter-hugging comet via CSS offset-path (constant arc speed on any aspect ratio) */}
      <span
        aria-hidden="true"
        class="cult-beam-comet pointer-events-none absolute top-0 left-0 h-[28px] w-[88px] opacity-85 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          "offset-path": "inset(0 round 12px)",
          "--cult-beam-duration": "4.2s",
          background: `radial-gradient(ellipse 50% 50% at 72% 50%, color-mix(in srgb, ${beamColor()} 95%, white) 0%, ${beamColor()} 38%, transparent 74%)`,
        }}
      />
      <span class="relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-[10.5px] bg-[hsl(var(--card))] px-4 py-2 text-sm font-medium text-[hsl(var(--foreground))] transition-colors duration-150 group-hover:bg-[hsl(var(--muted))]/65">
        {props.children}
      </span>
    </ButtonPrimitive.Root>
  );
}

export default BgAnimateButton;
