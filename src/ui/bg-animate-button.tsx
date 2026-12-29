import type { JSX, ValidComponent } from "@solidjs/web";
import { omit, Show } from "solid-js";
import * as ButtonPrimitive from "@kobalte/core/button";
import type { PolymorphicProps } from "@kobalte/core/polymorphic";
import { cn } from "../lib/utils";
import { OrganicPerimeterBeam } from "./organic-perimeter-beam";

export type BgAnimateGradient =
  | "signal"
  | "warm"
  | "ink"
  | "ocean"
  | "candy"
  | "forest"
  | "sunset"
  | "nebula"
  | "sunrise";

export type BgAnimateButtonProps<T extends ValidComponent = "button"> =
  ButtonPrimitive.ButtonRootProps<T> & {
    class?: string;
    children?: JSX.Element;
    gradient?: BgAnimateGradient;
    /** `"beam"` (default) uses the organic perimeter edge light; `"fill"` matches upstream Cult UI's spinning conic gradient pill. */
    variant?: "beam" | "fill";
    durationSec?: number;
  };

const UPSTREAM_CONIC_MAP: Record<string, { bg: string; text: string }> = {
  ocean: {
    bg: "bg-[conic-gradient(from_90deg_at_50%_50%,#a1c4fd_0%,#c2e9fb_50%,#a1c4fd_100%)]",
    text: "font-bold text-black",
  },
  candy: {
    bg: "bg-[conic-gradient(from_90deg_at_50%_50%,#ff9a9e_0%,#fad0c4_50%,#fad0c4_90%,#ff9a9e_100%)]",
    text: "font-bold text-black",
  },
  forest: {
    bg: "bg-[conic-gradient(from_90deg_at_50%_50%,#85d797_0%,#1a806b_50%,#85d797_100%)]",
    text: "font-bold text-black",
  },
  sunset: {
    bg: "bg-[conic-gradient(from_90deg_at_50%_50%,#fe5d75_0%,#f5af19_50%,#fe5d75_100%)]",
    text: "font-bold text-black",
  },
  nebula: {
    bg: "bg-[conic-gradient(from_90deg_at_50%_50%,#A77BFE_0%,#8860D0_50%,#A77BFE_100%)]",
    text: "font-bold text-white",
  },
  sunrise: {
    bg: "bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]",
    text: "font-bold text-white",
  },
};

export function BgAnimateButton<T extends ValidComponent = "button">(
  props: PolymorphicProps<T, BgAnimateButtonProps<T>>,
) {
  const rest = omit(
    props as BgAnimateButtonProps,
    "class",
    "children",
    "gradient",
    "variant",
    "durationSec",
  );

  const isFillMode = () =>
    props.variant === "fill" ||
    Boolean(props.gradient && props.gradient in UPSTREAM_CONIC_MAP);

  const upstreamPreset = () =>
    (props.gradient && UPSTREAM_CONIC_MAP[props.gradient]) ||
    UPSTREAM_CONIC_MAP.ocean;

  const beamColor = () =>
    props.gradient === "warm"
      ? "hsl(var(--accent-warm, 24 85% 50%))"
      : props.gradient === "ink"
        ? "hsl(var(--foreground))"
        : "hsl(var(--accent-signal, 186 64% 38%))";

  return (
    <Show
      when={isFillMode()}
      fallback={
        <ButtonPrimitive.Root
          class={cn(
            "group relative inline-flex min-h-10 cursor-pointer items-stretch overflow-visible rounded-[12px] bg-[hsl(var(--border))]/75 p-px",
            "shadow-soft-sm transition-[transform,box-shadow] duration-150 hover:shadow-soft active:scale-[0.99] motion-reduce:active:scale-100",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
            props.class,
          )}
          {...rest}
        >
          <span class="relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-[11px] bg-[hsl(var(--card))] px-4 py-2 text-sm font-medium text-[hsl(var(--foreground))] transition-colors duration-150 group-hover:bg-[hsl(var(--muted))]/65">
            {props.children}
          </span>
          <OrganicPerimeterBeam
            radius={12}
            durationSec={props.durationSec ?? 5.2}
            color={beamColor()}
            strokeWidth={1.65}
            inset={0.75}
            class="z-20"
          />
        </ButtonPrimitive.Root>
      }
    >
      <ButtonPrimitive.Root
        class={cn(
          "relative inline-block cursor-pointer overflow-hidden rounded-full p-[1.5px]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
          props.class,
        )}
        {...rest}
      >
        <span
          aria-hidden="true"
          class={cn(
            "cult-beam-rotator pointer-events-none absolute top-1/2 left-1/2 block h-[400%] w-[400%]",
            upstreamPreset().bg,
          )}
          style={{ "--cult-beam-duration": `${props.durationSec ?? 4}s` }}
        />
        <span
          class={cn(
            "relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-2 text-sm",
            "shadow-[0_2px_4px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.15),inset_0_-1px_2px_rgba(0,0,0,0.3)]",
            "dark:shadow-[0_2px_4px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(0,0,0,0.2),inset_0_-1px_2px_rgba(0,0,0,0.5)]",
            "transition-all duration-150 ease-in-out",
            upstreamPreset().text,
          )}
        >
          {props.children}
        </span>
      </ButtonPrimitive.Root>
    </Show>
  );
}

export default BgAnimateButton;
