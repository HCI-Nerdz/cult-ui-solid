import { createSignal, omit } from "solid-js";
import type { JSX, ValidComponent } from "@solidjs/web";
import * as ButtonPrimitive from "@kobalte/core/button";
import type { PolymorphicProps } from "@kobalte/core/polymorphic";
import { cn } from "../lib/utils";
import { OrganicPerimeterBeam } from "./organic-perimeter-beam";

export type BorderBeamButtonProps<T extends ValidComponent = "button"> =
  ButtonPrimitive.ButtonRootProps<T> & {
    class?: string;
    innerClass?: string;
    children?: JSX.Element;
    tone?: "signal" | "warm" | "ink";
    size?: "sm" | "default" | "lg";
    durationSec?: number;
    active?: () => boolean;
  };

const SIZE_CLASSES: Record<"sm" | "default" | "lg", string> = {
  sm: "min-h-8 px-3.5 py-1.5 text-xs",
  default: "min-h-10 px-4 py-2 text-sm",
  lg: "min-h-11 px-6 py-2.5 text-sm",
};

/**
 * Tactile button framed by a curvature-aware organic perimeter edge light.
 * Mirrors upstream Cult UI's `BorderBeamButton` role while boosting beam span
 * and brightness smoothly on hover/focus.
 */
export function BorderBeamButton<T extends ValidComponent = "button">(
  props: PolymorphicProps<T, BorderBeamButtonProps<T>>,
) {
  const [hovered, setHovered] = createSignal(false);
  const rest = omit(
    props as BorderBeamButtonProps,
    "class",
    "innerClass",
    "children",
    "tone",
    "size",
    "durationSec",
    "active",
  );

  const beamColor = () =>
    props.tone === "warm"
      ? "hsl(var(--accent-warm, 24 85% 50%))"
      : props.tone === "ink"
        ? "hsl(var(--foreground))"
        : "hsl(var(--accent-signal, 186 64% 38%))";

  const sizeKey = () => props.size ?? "default";

  return (
    <ButtonPrimitive.Root
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      class={cn(
        "group relative inline-flex cursor-pointer items-stretch overflow-visible rounded-[12px] p-px",
        "bg-[hsl(var(--border))]/75 shadow-soft-sm",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
        "dark:before:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
        "transition-[transform,box-shadow] duration-150 hover:shadow-soft active:scale-[0.99] motion-reduce:active:scale-100",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--background))]",
        props.class,
      )}
      {...rest}
    >
      <span
        class={cn(
          "relative z-10 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-[11px] font-medium",
          "bg-[hsl(var(--card))] text-[hsl(var(--foreground))]",
          "transition-colors duration-150 group-hover:bg-[hsl(var(--muted))]/65",
          SIZE_CLASSES[sizeKey()],
          props.innerClass,
        )}
      >
        {props.children}
      </span>
      <OrganicPerimeterBeam
        radius={12}
        durationSec={props.durationSec ?? 11}
        color={beamColor()}
        strokeWidth={1.25}
        inset={0.75}
        hovered={hovered}
        active={props.active}
        class="z-20"
      />
    </ButtonPrimitive.Root>
  );
}

export default BorderBeamButton;
