import { createSignal, omit, Show } from "solid-js";
import type { JSX, ValidComponent } from "@solidjs/web";
import * as ButtonPrimitive from "@kobalte/core/button";
import type { PolymorphicProps } from "@kobalte/core/polymorphic";
import { cva } from "class-variance-authority";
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
  | "sunrise"
  | "default";

export type BgAnimateButtonProps<T extends ValidComponent = "button"> =
  ButtonPrimitive.ButtonRootProps<T> & {
    class?: string;
    children?: JSX.Element;
    gradient?: BgAnimateGradient;
    /** `"beam"` (default for `signal`/`warm`/`ink`) uses the organic perimeter edge light; `"fill"` matches upstream Cult UI's spinning conic pill. */
    variant?: "beam" | "fill";
    shadow?: "flat" | "soft" | "base" | "deep" | "deeper";
    rounded?: "full" | "xl" | "2xl" | "3xl" | "sm" | "xs" | "base";
    animation?: "spin" | "spin-slow" | "spin-fast" | "pulse";
    durationSec?: number;
  };

const fillOuterRounded = cva("relative inline-block cursor-pointer overflow-hidden p-[1.5px]", {
  variants: {
    rounded: {
      full: "rounded-full",
      xl: "rounded-xl",
      "2xl": "rounded-2xl",
      "3xl": "rounded-3xl",
      sm: "rounded-sm",
      xs: "rounded-xs",
      base: "rounded",
    },
  },
  defaultVariants: {
    rounded: "full",
  },
});

const fillInnerVariants = cva(
  "relative z-10 inline-flex w-full items-center justify-center gap-2 px-6 py-2 text-sm transition-all duration-150 ease-in-out",
  {
    variants: {
      rounded: {
        full: "rounded-full",
        xl: "rounded-xl",
        "2xl": "rounded-2xl",
        "3xl": "rounded-3xl",
        sm: "rounded-sm",
        xs: "rounded-xs",
        base: "rounded",
      },
      shadow: {
        flat: "",
        soft: "shadow-[0_2px_4px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.15),inset_0_-1px_2px_rgba(0,0,0,0.3)] dark:shadow-[0_2px_4px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(0,0,0,0.2),inset_0_-1px_2px_rgba(0,0,0,0.5)]",
        base: "shadow-[0_3px_5px_rgba(0,0,0,0.2),inset_0_0.5px_1px_rgba(255,255,255,0.1),inset_0_-2px_3px_rgba(0,0,0,0.4)] dark:shadow-[0_3px_5px_rgba(0,0,0,0.3),inset_0_0.5px_1px_rgba(0,0,0,0.2),inset_0_-2px_3px_rgba(0,0,0,0.6)]",
        deep: "shadow-[0_4px_6px_rgba(0,0,0,0.25),inset_0_1px_2px_rgba(255,255,255,0.2),inset_0_-2px_4px_rgba(0,0,0,0.5)] dark:shadow-[0_4px_6px_rgba(0,0,0,0.35),inset_0_1px_2px_rgba(0,0,0,0.3),inset_0_-2px_4px_rgba(0,0,0,0.7)]",
        deeper:
          "shadow-[0_6px_8px_rgba(0,0,0,0.3),inset_0_2px_3px_rgba(255,255,255,0.25),inset_0_-3px_6px_rgba(0,0,0,0.6)] dark:shadow-[0_6px_8px_rgba(0,0,0,0.4),inset_0_2px_3px_rgba(0,0,0,0.35),inset_0_-3px_6px_rgba(0,0,0,0.8)]",
      },
    },
    defaultVariants: {
      rounded: "full",
      shadow: "soft",
    },
  },
);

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
  default: {
    bg: "bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]",
    text: "font-bold text-white",
  },
};

export function BgAnimateButton<T extends ValidComponent = "button">(
  props: PolymorphicProps<T, BgAnimateButtonProps<T>>,
) {
  const [hovered, setHovered] = createSignal(false);
  const rest = omit(
    props as BgAnimateButtonProps,
    "class",
    "children",
    "gradient",
    "variant",
    "shadow",
    "rounded",
    "animation",
    "durationSec",
  );

  const isFillMode = () =>
    props.variant === "fill" ||
    Boolean(props.gradient && props.gradient in UPSTREAM_CONIC_MAP);

  const upstreamPreset = () =>
    (props.gradient && UPSTREAM_CONIC_MAP[props.gradient]) ||
    UPSTREAM_CONIC_MAP.ocean;

  const animDuration = () => {
    if (props.durationSec) return `${props.durationSec}s`;
    if (props.animation === "spin-fast") return "2s";
    if (props.animation === "spin-slow") return "8s";
    return "4s";
  };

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
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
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
            durationSec={props.durationSec ?? 5.4}
            color={beamColor()}
            strokeWidth={1.6}
            inset={0.75}
            hovered={hovered}
            class="z-20"
          />
        </ButtonPrimitive.Root>
      }
    >
      <ButtonPrimitive.Root
        class={cn(
          fillOuterRounded({ rounded: props.rounded }),
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
          props.class,
        )}
        {...rest}
      >
        <span
          aria-hidden="true"
          class={cn(
            "pointer-events-none absolute top-1/2 left-1/2 block h-[400%] w-[400%]",
            props.animation === "pulse" ? "animate-pulse" : "cult-beam-rotator",
            upstreamPreset().bg,
          )}
          style={{ "--cult-beam-duration": animDuration() }}
        />
        <span
          class={cn(
            fillInnerVariants({ rounded: props.rounded, shadow: props.shadow }),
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
