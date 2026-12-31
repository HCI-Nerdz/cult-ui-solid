import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";
import { cn } from "../lib/utils";

export interface TextureCardProps extends JSX.HTMLAttributes<HTMLDivElement> {
  class?: string;
  innerClass?: string;
  children?: JSX.Element;
}

export function TextureCardStyled(props: TextureCardProps) {
  const rest = omit(props, "class", "innerClass", "children");
  return (
    <div
      class={cn(
        "flex flex-col rounded-[24px] border border-white/60 dark:border-white/10",
        "bg-gradient-to-b from-[hsl(var(--muted))] to-[hsl(var(--card))] shadow-soft",
        props.class,
      )}
      {...rest}
    >
      {/* Nested structure for tactile cult-ui bevel borders */}
      <div class="flex flex-auto flex-col rounded-[23px] border border-black/10 dark:border-black/60">
        <div class="flex flex-auto flex-col rounded-[22px] border border-white/50 dark:border-white/5">
          <div class="flex flex-auto flex-col rounded-[21px] border border-black/15 dark:border-black/50">
            <div
              class={cn(
                "flex w-full flex-auto flex-col rounded-[20px] border border-white/50 text-[hsl(var(--muted-foreground))] dark:border-white/10",
                props.innerClass,
              )}
            >
              {props.children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TextureCard(props: TextureCardProps) {
  const rest = omit(props, "class", "innerClass", "children");
  return (
    <div
      class={cn(
        "flex flex-col rounded-[var(--radius-panel,1.25rem)] border border-white/60 dark:border-[hsl(var(--border))]/40 shadow-soft",
        props.class,
      )}
      {...rest}
    >
      <div class="flex flex-auto flex-col rounded-[calc(var(--radius-panel,1.25rem)-1px)] border border-black/10 dark:border-black/55">
        <div class="flex flex-auto flex-col rounded-[calc(var(--radius-panel,1.25rem)-2px)] border border-white/50 dark:border-white/5">
          <div class="flex flex-auto flex-col rounded-[calc(var(--radius-panel,1.25rem)-3px)] border border-black/15 dark:border-black/45">
            <div
              class={cn(
                "flex w-full flex-auto flex-col rounded-[calc(var(--radius-panel,1.25rem)-4px)] border border-white/50 bg-gradient-to-b from-[hsl(var(--card))]/85 to-[hsl(var(--secondary))]/55 text-[hsl(var(--muted-foreground))] dark:border-white/10",
                props.innerClass,
              )}
            >
              {props.children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TextureCardHeader(props: TextureCardProps) {
  const rest = omit(props, "class", "children");
  return (
    <div class={cn("px-6 first:pt-6 last:pb-6", props.class)} {...rest}>
      {props.children}
    </div>
  );
}

export function TextureCardTitle(props: JSX.HTMLAttributes<HTMLHeadingElement> & { class?: string; children?: JSX.Element }) {
  const rest = omit(props, "class", "children");
  return (
    <h3
      class={cn("text-lg leading-tight font-semibold tracking-tight text-[hsl(var(--foreground))]", props.class)}
      {...rest}
    >
      {props.children}
    </h3>
  );
}

export function TextureCardDescription(props: JSX.HTMLAttributes<HTMLParagraphElement> & { class?: string; children?: JSX.Element }) {
  const rest = omit(props, "class", "children");
  return (
    <p class={cn("mt-1.5 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]", props.class)} {...rest}>
      {props.children}
    </p>
  );
}

export function TextureCardContent(props: TextureCardProps) {
  const rest = omit(props, "class", "children");
  return (
    <div class={cn("px-6 py-4", props.class)} {...rest}>
      {props.children}
    </div>
  );
}

export function TextureCardFooter(props: TextureCardProps) {
  const rest = omit(props, "class", "children");
  return (
    <div class={cn("flex items-center justify-between gap-2 px-6 py-4", props.class)} {...rest}>
      {props.children}
    </div>
  );
}

export function TextureSeparator(props: { class?: string }) {
  return (
    <div
      class={cn(
        "border-b border-t border-t-white/60 border-b-black/10 dark:border-t-black/55 dark:border-b-white/10",
        props.class,
      )}
    />
  );
}

export default TextureCard;
