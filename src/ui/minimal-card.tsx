import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";
import { cn } from "../lib/utils";

export function MinimalCard(
  props: JSX.HTMLAttributes<HTMLDivElement> & { class?: string; children?: JSX.Element },
) {
  const rest = omit(props, "class", "children");
  return (
    <div
      class={cn(
        "rounded-[24px] bg-[hsl(var(--card))] p-2 no-underline transition-colors duration-150",
        "shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05),0px_1px_1px_0px_rgba(255,252,240,0.5)_inset,0px_0px_0px_1px_hsla(0,0%,100%,0.1)_inset,0px_0px_1px_0px_rgba(28,27,26,0.5),rgba(17,24,28,0.08)_0_0_0_1px,rgba(17,24,28,0.08)_0_1px_2px_-1px,rgba(17,24,28,0.04)_0_2px_4px]",
        "dark:bg-[hsl(var(--muted))]/65 dark:shadow-[0_1px_0_0_rgba(255,255,255,0.03)_inset,0_0_0_1px_rgba(255,255,255,0.03)_inset,0_0_0_1px_rgba(0,0,0,0.1),0_2px_2px_0_rgba(0,0,0,0.1),0_4px_4px_0_rgba(0,0,0,0.1),0_8px_8px_0_rgba(0,0,0,0.1)]",
        props.class,
      )}
      {...rest}
    >
      {props.children}
    </div>
  );
}

export function MinimalCardImage(
  props: JSX.ImgHTMLAttributes<HTMLImageElement> & { class?: string; src: string; alt: string },
) {
  const rest = omit(props, "class", "src", "alt");
  return (
    <div
      class={cn(
        "relative w-full overflow-hidden rounded-[20px] bg-[hsl(var(--muted))]",
        "shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05),0px_1px_1px_0px_rgba(255,252,240,0.5)_inset,0px_0px_0px_1px_hsla(0,0%,100%,0.1)_inset,0px_0px_1px_0px_rgba(28,27,26,0.5)]",
        "dark:shadow-[0_1px_0_0_rgba(255,255,255,0.03)_inset,0_0_0_1px_rgba(255,255,255,0.03)_inset,0_0_0_1px_rgba(0,0,0,0.1),0_2px_2px_0_rgba(0,0,0,0.1),0_4px_4px_0_rgba(0,0,0,0.1),0_8px_8px_0_rgba(0,0,0,0.1)]",
      )}
    >
      <img
        src={props.src}
        alt={props.alt}
        class={cn("h-full w-full rounded-[16px] object-cover transition-transform duration-300 group-hover:scale-[1.01]", props.class)}
        {...rest}
      />
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 rounded-[16px]">
        <div class="absolute inset-0 rounded-[16px] shadow-[0px_0px_0px_1px_rgba(0,0,0,.07),0px_0px_0px_3px_#fff,0px_0px_0px_4px_rgba(0,0,0,.08)] dark:shadow-[0px_0px_0px_1px_rgba(0,0,0,.07),0px_0px_0px_3px_rgba(100,100,100,0.3),0px_0px_0px_4px_rgba(0,0,0,.08)]" />
        <div class="absolute inset-0 rounded-[16px] dark:shadow-[0px_1px_1px_0px_rgba(0,0,0,0.15),0px_1px_1px_0px_rgba(0,0,0,0.15)_inset,0px_0px_0px_1px_rgba(0,0,0,0.15)_inset,0px_0px_1px_0px_rgba(0,0,0,0.15)]" />
      </div>
    </div>
  );
}

export function MinimalCardTitle(
  props: JSX.HTMLAttributes<HTMLHeadingElement> & { class?: string; children?: JSX.Element },
) {
  const rest = omit(props, "class", "children");
  return (
    <h3
      class={cn("mt-3 px-2 text-base font-semibold leading-snug tracking-tight text-[hsl(var(--foreground))]", props.class)}
      {...rest}
    >
      {props.children}
    </h3>
  );
}

export function MinimalCardDescription(
  props: JSX.HTMLAttributes<HTMLParagraphElement> & { class?: string; children?: JSX.Element },
) {
  const rest = omit(props, "class", "children");
  return (
    <p
      class={cn("mt-1 px-2 pb-2 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]", props.class)}
      {...rest}
    >
      {props.children}
    </p>
  );
}

export function MinimalCardContent(
  props: JSX.HTMLAttributes<HTMLDivElement> & { class?: string; children?: JSX.Element },
) {
  const rest = omit(props, "class", "children");
  return (
    <div class={cn("px-2 py-2", props.class)} {...rest}>
      {props.children}
    </div>
  );
}

export function MinimalCardFooter(
  props: JSX.HTMLAttributes<HTMLDivElement> & { class?: string; children?: JSX.Element },
) {
  const rest = omit(props, "class", "children");
  return (
    <div
      class={cn(
        "mt-2 flex items-center justify-between gap-2 border-t border-[hsl(var(--border))]/70 px-2 pt-2.5 pb-1 text-xs text-[hsl(var(--muted-foreground))]",
        props.class,
      )}
      {...rest}
    >
      {props.children}
    </div>
  );
}

export default MinimalCard;
