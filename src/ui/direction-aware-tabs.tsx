import { createMemo, createSignal, For, onSettled } from "solid-js";
import type { JSX } from "@solidjs/web";
import { cn } from "../lib/utils";

export interface Tab {
  id: number;
  label: string;
  content: JSX.Element;
}

export interface DirectionAwareTabsProps {
  tabs: Tab[];
  class?: string;
  rounded?: string;
  roundedInner?: string;
  value?: number;
  onChange?: (tabId: number) => void;
}

export function DirectionAwareTabs(props: DirectionAwareTabsProps) {
  const [internalActive, setInternalActive] = createSignal(props.tabs[0]?.id ?? 0);
  const [direction, setDirection] = createSignal<1 | -1>(1);
  const [thumb, setThumb] = createSignal({ x: 0, width: 0 });
  const btnRefs = new Map<number, HTMLButtonElement>();
  let barRef: HTMLDivElement | undefined;

  const activeId = () => (props.value !== undefined ? props.value : internalActive());

  const measure = () => {
    const btn = btnRefs.get(activeId());
    if (!btn || !barRef) return;
    const barRect = barRef.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    setThumb({ x: btnRect.left - barRect.left, width: btnRect.width });
  };

  onSettled(() => {
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : undefined;
    if (barRef && ro) ro.observe(barRef);
    return () => ro?.disconnect();
  });

  const handleTabClick = (nextId: number) => {
    const current = activeId();
    if (nextId === current) return;
    setDirection(nextId > current ? 1 : -1);
    setInternalActive(nextId);
    props.onChange?.(nextId);
    queueMicrotask(measure);
  };

  const activeTabContent = createMemo(() => {
    const id = activeId();
    return props.tabs.find((t) => t.id === id)?.content ?? null;
  });

  return (
    <div class={cn("flex w-full flex-col gap-4", props.class)}>
      <div class="w-full overflow-x-auto pb-1">
        <div
          ref={barRef}
          role="tablist"
          class={cn(
            "relative inline-flex min-w-fit items-center gap-0.5 bg-[hsl(var(--muted))] p-1 shadow-soft-sm",
            props.rounded ?? "rounded-full",
          )}
        >
          <div
            aria-hidden="true"
            class={cn(
              "pointer-events-none absolute top-1 bottom-1 left-0 bg-[hsl(var(--card))] shadow-soft-sm transition-[transform,width] duration-250 ease-out motion-reduce:transition-none",
              props.roundedInner ?? "rounded-full",
            )}
            style={{
              width: `${thumb().width}px`,
              transform: `translateX(${thumb().x}px)`,
            }}
          />
          <For each={props.tabs}>
            {(tab) => {
              const selected = () => activeId() === tab.id;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={selected() ? "true" : "false"}
                  ref={(el) => {
                    btnRefs.set(tab.id, el);
                  }}
                  onClick={() => handleTabClick(tab.id)}
                  class={cn(
                    "relative z-10 inline-flex min-h-9 cursor-pointer items-center justify-center whitespace-nowrap px-3.5 py-1.5 text-sm font-medium transition-colors duration-150",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
                    props.roundedInner ?? "rounded-full",
                    selected()
                      ? "text-[hsl(var(--foreground))]"
                      : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]",
                  )}
                >
                  {tab.label}
                </button>
              );
            }}
          </For>
        </div>
      </div>

      <div
        role="tabpanel"
        class={cn(direction() > 0 ? "cult-tab-next" : "cult-tab-prev")}
        data-active-tab={activeId()}
      >
        {activeTabContent()}
      </div>
    </div>
  );
}

export default DirectionAwareTabs;
