import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";
import { cn } from "../lib/utils";
import { OrganicPerimeterBeam } from "./organic-perimeter-beam";

export interface BorderBeamCardProps {
  class?: string;
  innerClass?: string;
  contentClassName?: string;
  durationSec?: number;
  borderRadius?: number;
  size?: "default" | "sm";
  tone?: "signal" | "warm";
  active?: () => boolean;
  children?: JSX.Element;
}

/**
 * Concentric rounded card shell with an unclipped curvature-aware organic
 * perimeter edge light (`overflow-visible` so optical bloom never clips).
 * Provides the same compound header/title/description/action/content/footer
 * slots as upstream Cult UI's `BorderBeamCard`.
 */
export function BorderBeamCard(props: BorderBeamCardProps) {
  const beamColor = () =>
    props.tone === "warm"
      ? "hsl(var(--accent-warm, 24 85% 50%))"
      : "hsl(var(--accent-signal, 186 64% 38%))";

  const radius = () => props.borderRadius ?? 24;

  return (
    <div
      class={cn(
        "relative w-full overflow-visible bg-[hsl(var(--border))]/75 p-px",
        "shadow-[0_1px_0_rgba(0,0,0,0.04),0_1px_2px_-0.5px_rgba(0,0,0,0.07)]",
        "dark:shadow-[0_1px_0_rgba(255,255,255,0.06),0_1px_2px_-0.5px_rgba(0,0,0,0.45)]",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
        "dark:before:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
        props.borderRadius == null && "rounded-[24px]",
        props.class,
      )}
      style={props.borderRadius != null ? { "border-radius": `${props.borderRadius}px` } : undefined}
    >
      <div
        class={cn(
          "relative z-10 h-full w-full bg-[hsl(var(--card))]",
          props.borderRadius == null && "rounded-[23px]",
          props.size === "sm" ? "p-4 text-sm" : "p-5 sm:p-6",
          props.innerClass,
          props.contentClassName,
        )}
        style={
          props.borderRadius != null
            ? { "border-radius": `${Math.max(0, props.borderRadius - 1)}px` }
            : undefined
        }
      >
        {props.children}
      </div>
      <OrganicPerimeterBeam
        radius={radius()}
        durationSec={props.durationSec ?? 8.5}
        color={beamColor()}
        strokeWidth={1.75}
        inset={0.9}
        active={props.active}
        class="z-20"
      />
    </div>
  );
}

export function BorderBeamCardHeader(
  props: JSX.HTMLAttributes<HTMLDivElement> & { class?: string; children?: JSX.Element },
) {
  const rest = omit(props, "class", "children");
  return (
    <div class={cn("flex flex-col gap-1.5 pb-4", props.class)} {...rest}>
      {props.children}
    </div>
  );
}

export function BorderBeamCardTitle(
  props: JSX.HTMLAttributes<HTMLHeadingElement> & { class?: string; children?: JSX.Element },
) {
  const rest = omit(props, "class", "children");
  return (
    <h3
      class={cn("text-balance text-lg font-semibold leading-tight tracking-tight text-[hsl(var(--foreground))]", props.class)}
      {...rest}
    >
      {props.children}
    </h3>
  );
}

export function BorderBeamCardDescription(
  props: JSX.HTMLAttributes<HTMLParagraphElement> & { class?: string; children?: JSX.Element },
) {
  const rest = omit(props, "class", "children");
  return (
    <p class={cn("text-pretty text-sm leading-relaxed text-[hsl(var(--muted-foreground))]", props.class)} {...rest}>
      {props.children}
    </p>
  );
}

export function BorderBeamCardAction(
  props: JSX.HTMLAttributes<HTMLDivElement> & { class?: string; children?: JSX.Element },
) {
  const rest = omit(props, "class", "children");
  return (
    <div class={cn("flex items-center gap-2", props.class)} {...rest}>
      {props.children}
    </div>
  );
}

export function BorderBeamCardContent(
  props: JSX.HTMLAttributes<HTMLDivElement> & { class?: string; children?: JSX.Element },
) {
  const rest = omit(props, "class", "children");
  return (
    <div class={cn("w-full", props.class)} {...rest}>
      {props.children}
    </div>
  );
}

export function BorderBeamCardFooter(
  props: JSX.HTMLAttributes<HTMLDivElement> & { class?: string; children?: JSX.Element },
) {
  const rest = omit(props, "class", "children");
  return (
    <div
      class={cn(
        "mt-4 flex items-center justify-between gap-2 border-t border-[hsl(var(--border))]/70 pt-4 text-xs text-[hsl(var(--muted-foreground))]",
        props.class,
      )}
      {...rest}
    >
      {props.children}
    </div>
  );
}

export default BorderBeamCard;
