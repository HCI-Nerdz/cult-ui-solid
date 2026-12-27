import { createSignal, For, onSettled } from "solid-js";
import * as ToggleGroup from "@kobalte/core/toggle-group";
import { cn } from "../lib/utils";

export interface HaloSegmentedItem {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface HaloSegmentedProps {
  items: HaloSegmentedItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  translucent?: boolean;
  showGlow?: boolean;
  ariaLabel?: string;
  class?: string;
}

export function HaloSegmented(props: HaloSegmentedProps) {
  const [internal, setInternal] = createSignal(props.defaultValue ?? props.items[0]?.value ?? "");
  const [thumb, setThumb] = createSignal({ x: 0, width: 0 });
  const itemRefs = new Map<string, HTMLElement>();
  let trackRef: HTMLDivElement | undefined;

  const selected = () => (props.value !== undefined ? props.value : internal());

  const measure = () => {
    const el = itemRefs.get(selected());
    if (!el || !trackRef) return;
    const tRect = trackRef.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    setThumb({ x: eRect.left - tRect.left, width: eRect.width });
  };

  onSettled(() => {
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : undefined;
    if (trackRef && ro) ro.observe(trackRef);
    return () => ro?.disconnect();
  });

  const handleSelect = (val: string) => {
    if (!val) return;
    setInternal(val);
    props.onValueChange?.(val);
    queueMicrotask(measure);
  };

  return (
    <div class={cn("relative inline-flex w-full max-w-full flex-col", props.class)}>
      {props.showGlow !== false && (
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -inset-1 overflow-hidden rounded-full opacity-35 blur-md dark:opacity-45"
        >
          <div
            class="cult-halo-blob-a absolute -top-2 h-10 w-32 rounded-full"
            style={{ background: "linear-gradient(90deg, hsl(var(--accent-signal, 186 64% 38%)), hsl(var(--accent-warm, 24 85% 50%)))" }}
          />
          <div
            class="cult-halo-blob-b absolute -bottom-2 h-10 w-32 rounded-full"
            style={{ background: "linear-gradient(90deg, hsl(var(--accent-warm, 24 85% 50%)), hsl(var(--accent-signal, 186 64% 38%)))" }}
          />
        </div>
      )}

      <div
        class={cn(
          "relative rounded-full border border-[hsl(var(--border))]/90",
          "shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_1px_2px_rgba(0,0,0,0.04),0_4px_14px_rgba(0,0,0,0.05)]",
          "dark:shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_1px_2px_rgba(0,0,0,0.35),0_4px_20px_rgba(0,0,0,0.35)]",
          props.translucent && "backdrop-blur-xl backdrop-saturate-150",
        )}
        style={{
          background: props.translucent
            ? "color-mix(in srgb, hsl(var(--card)) 82%, transparent)"
            : "linear-gradient(to bottom, hsl(var(--card)) 0%, hsl(var(--muted)) 100%)",
        }}
      >
        <div class="relative p-1" ref={trackRef}>
          <div
            aria-hidden="true"
            class={cn(
              "pointer-events-none absolute top-1 bottom-1 left-0 rounded-full",
              "border border-[hsl(var(--border))]/80 bg-[hsl(var(--background))]",
              "shadow-[0_1px_0_rgba(255,255,255,0.16)_inset,0_2px_8px_rgba(0,0,0,0.06)]",
              "dark:border-white/12 dark:bg-[hsl(var(--card))] dark:shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_4px_12px_rgba(0,0,0,0.35)]",
              "transition-[transform,width] duration-250 ease-out motion-reduce:transition-none",
            )}
            style={{
              width: `${thumb().width}px`,
              transform: `translateX(${thumb().x}px)`,
            }}
          />

          <ToggleGroup.Root
            aria-label={props.ariaLabel}
            class="relative z-10 flex min-w-0 gap-0"
            disabled={props.disabled}
            multiple={false}
            value={selected()}
            onChange={(val) => {
              if (typeof val === "string" && val.length > 0) handleSelect(val);
            }}
          >
            <For each={props.items}>
              {(item) => (
                <ToggleGroup.Item
                  value={item.value}
                  disabled={item.disabled}
                  ref={(el: HTMLElement) => {
                    itemRefs.set(item.value, el);
                  }}
                  class={cn(
                    "relative flex min-h-9 min-w-0 flex-1 cursor-pointer items-center justify-center rounded-full px-3.5 py-2",
                    "text-center text-sm font-medium tracking-tight text-[hsl(var(--muted-foreground))] antialiased",
                    "outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
                    "disabled:pointer-events-none disabled:opacity-50",
                    "aria-pressed:text-[hsl(var(--foreground))]",
                  )}
                >
                  {item.label}
                </ToggleGroup.Item>
              )}
            </For>
          </ToggleGroup.Root>
        </div>
      </div>
    </div>
  );
}

export default HaloSegmented;
