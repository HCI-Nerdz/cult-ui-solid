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
        "w-full overflow-hidden transition-[max-height,opacity] duration-300 ease-out motion-reduce:transition-none",
        props.isHovered ? "max-h-[260px] opacity-100" : "max-h-[54px] opacity-95",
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
        "group relative flex min-h-[268px] flex-col justify-between overflow-hidden rounded-2xl p-5 text-sm",
        "bg-[hsl(var(--card))] shadow-soft transition-[transform,box-shadow] duration-200 hover:shadow-soft-md",
        "hover:scale-[1.01] motion-reduce:hover:scale-100",
        "focus-within:shadow-soft-md focus-within:ring-2 focus-within:ring-[hsl(var(--ring))]",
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

      <div class="my-4 flex flex-1 items-center">{props.middleContent}</div>

      <ShiftCardContent isHovered={isHovered()}>
        {props.bottomContent}
      </ShiftCardContent>
    </article>
  );
}

export default ShiftCard;
