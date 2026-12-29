import { createSignal } from "solid-js";
import type { JSX } from "@solidjs/web";
import { cn } from "../lib/utils";

export interface ShiftCardProps {
  class?: string;
  topContent?: JSX.Element;
  topAnimateContent?: JSX.Element;
  middleContent?: JSX.Element;
  bottomContent?: JSX.Element;
}

export function ShiftCardHeader(props: JSX.HTMLAttributes<HTMLDivElement> & { class?: string; children?: JSX.Element }) {
  return <div class={props.class}>{props.children}</div>;
}

export function ShiftCardContent(props: { isHovered: boolean; class?: string; children?: JSX.Element }) {
  return (
    <div
      class={cn(
        "absolute inset-x-0 bottom-0 z-20 rounded-b-2xl border-t border-[hsl(var(--border))]/80 bg-[hsl(var(--card))]/97 px-5 py-4 backdrop-blur-md",
        "transition-[transform,opacity] duration-250 ease-out motion-reduce:transition-none",
        props.isHovered ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
        props.class,
      )}
    >
      {props.children}
    </div>
  );
}

export function ShiftCard(props: ShiftCardProps) {
  const [isHovered, setHovered] = createSignal(false);

  return (
    <article
      class={cn(
        // Strict fixed height — hovering reveals an inner slide-up drawer so card & section never resize
        "group relative flex h-[252px] flex-col justify-between overflow-hidden rounded-2xl p-5 text-sm sm:h-[264px]",
        "bg-[hsl(var(--card))] transition-shadow duration-200",
        "shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05),0px_1px_1px_0px_rgba(255,252,240,0.5)_inset,0px_0px_0px_1px_hsla(0,0%,100%,0.1)_inset,0px_0px_1px_0px_rgba(28,27,26,0.5)]",
        "dark:shadow-[0_1px_0_0_rgba(255,255,255,0.03)_inset,0_0_0_1px_rgba(255,255,255,0.03)_inset,0_0_0_1px_rgba(0,0,0,0.1),0_2px_2px_0_rgba(0,0,0,0.1),0_4px_4px_0_rgba(0,0,0,0.1),0_8px_8px_0_rgba(0,0,0,0.1)]",
        "hover:shadow-soft-md focus-within:shadow-soft-md focus-within:ring-2 focus-within:ring-[hsl(var(--ring))]",
        props.class,
      )}
      tabindex="0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusIn={() => setHovered(true)}
      onFocusOut={() => setHovered(false)}
      onClick={() => setHovered((v) => !v)}
    >
      <div class="relative z-10 flex w-full items-start justify-between gap-2">
        <div class="min-w-0 flex-1">{props.topContent}</div>
        <div
          class={cn(
            "shrink-0 transition-[opacity,transform] duration-200 motion-reduce:transition-none",
            isHovered() ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
          )}
        >
          {props.topAnimateContent}
        </div>
      </div>

      <div
        class={cn(
          "relative z-10 flex flex-1 items-center transition-transform duration-250 ease-out motion-reduce:transition-none",
          isHovered() ? "-translate-y-6" : "translate-y-0",
        )}
      >
        {props.middleContent}
      </div>

      <ShiftCardContent isHovered={isHovered()}>
        {props.bottomContent}
      </ShiftCardContent>
    </article>
  );
}

export default ShiftCard;
