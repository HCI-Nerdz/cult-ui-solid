import { createContext, createSignal, Show, useContext } from "solid-js";
import type { JSX } from "@solidjs/web";
import { cn } from "../lib/utils";

interface ExpandableCtx {
  isExpanded: () => boolean;
  toggle: () => void;
}

const ExpandableContext = createContext<ExpandableCtx>();

export function useExpandable(): ExpandableCtx {
  const ctx = useContext(ExpandableContext);
  if (!ctx) {
    throw new Error("Expandable subcomponents must be used inside <Expandable />");
  }
  return ctx;
}

export interface ExpandableProps {
  defaultExpanded?: boolean;
  expanded?: boolean;
  onExpandChange?: (expanded: boolean) => void;
  class?: string;
  children?: JSX.Element;
}

export function Expandable(props: ExpandableProps) {
  const [internal, setInternal] = createSignal(Boolean(props.defaultExpanded));
  const isExpanded = () => (props.expanded !== undefined ? props.expanded : internal());
  const toggle = () => {
    const next = !isExpanded();
    setInternal(next);
    props.onExpandChange?.(next);
  };
  return (
    <ExpandableContext value={{ isExpanded, toggle }}>
      <div class={props.class}>{props.children}</div>
    </ExpandableContext>
  );
}

export function ExpandableCard(props: { class?: string; children?: JSX.Element }) {
  const { isExpanded } = useExpandable();
  return (
    <article
      data-expanded={isExpanded() ? "true" : "false"}
      class={cn(
        "overflow-hidden rounded-[24px] bg-[hsl(var(--card))] shadow-soft transition-shadow duration-200 hover:shadow-soft-md",
        "dark:bg-[hsl(var(--muted))]/60",
        props.class,
      )}
    >
      {props.children}
    </article>
  );
}

export function ExpandableTrigger(props: { class?: string; children?: JSX.Element }) {
  const { isExpanded, toggle } = useExpandable();
  return (
    <button
      type="button"
      aria-expanded={isExpanded() ? "true" : "false"}
      onClick={toggle}
      class={cn(
        "flex w-full cursor-pointer items-center justify-between gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[hsl(var(--ring))]",
        props.class,
      )}
    >
      {props.children}
    </button>
  );
}

export function ExpandableCardHeader(props: { class?: string; children?: JSX.Element }) {
  return <div class={cn("px-5 pt-5 pb-3 sm:px-6", props.class)}>{props.children}</div>;
}

export function ExpandableCardContent(props: { class?: string; children?: JSX.Element }) {
  return <div class={cn("px-5 pb-4 sm:px-6", props.class)}>{props.children}</div>;
}

export function ExpandableContent(props: { class?: string; children?: JSX.Element }) {
  const { isExpanded } = useExpandable();
  return (
    <div
      class={cn(
        "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
        isExpanded() ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
    >
      <div class="overflow-hidden">
        <Show when={isExpanded()}>
          <div class={cn("border-t border-[hsl(var(--border))]/70 pt-4", props.class)}>
            {props.children}
          </div>
        </Show>
      </div>
    </div>
  );
}

export function ExpandableCardFooter(props: { class?: string; children?: JSX.Element }) {
  return (
    <div class={cn("flex items-center justify-between gap-2 border-t border-[hsl(var(--border))]/60 px-5 py-3 text-xs text-[hsl(var(--muted-foreground))] sm:px-6", props.class)}>
      {props.children}
    </div>
  );
}

export default Expandable;
