import { For } from "solid-js";
import { cn } from "../lib/utils";

export interface StripeBgGuidesProps {
  columnCount?: number;
  class?: string;
  contained?: boolean;
}

export function StripeBgGuides(props: StripeBgGuidesProps) {
  const cols = () => Array.from({ length: props.columnCount ?? 5 });

  return (
    <div
      aria-hidden="true"
      class={cn(
        "pointer-events-none inset-0 z-0 flex justify-between overflow-hidden",
        props.contained ? "absolute" : "fixed",
        props.class,
      )}
    >
      <For each={cols()}>
        {() => (
          <div class="h-full w-px bg-[hsl(var(--border))]/45 dark:bg-[hsl(var(--border))]/30" />
        )}
      </For>
    </div>
  );
}

export default StripeBgGuides;
