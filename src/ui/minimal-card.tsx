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
        "rounded-[24px] bg-[hsl(var(--card))] p-2.5 shadow-soft transition-shadow duration-150 hover:shadow-soft-md",
        "dark:bg-[hsl(var(--muted))]/65",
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
    <div class="relative w-full overflow-hidden rounded-[16px] bg-[hsl(var(--muted))] shadow-soft-sm">
      <img
        src={props.src}
        alt={props.alt}
        class={cn("h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]", props.class)}
        {...rest}
      />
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
