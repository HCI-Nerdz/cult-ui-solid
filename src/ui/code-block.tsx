import { createSignal, For } from "solid-js";
import { cn } from "~/lib/utils";
import { CopyButton } from "~/ui/copy-button";

export interface CodeTab {
  label: string;
  code: string;
  language?: string;
}

export interface CodeBlockProps {
  code: string | CodeTab[];
  class?: string;
}

export function CodeBlock(props: CodeBlockProps) {
  const tabs = (): CodeTab[] =>
    typeof props.code === "string" ? [{ label: "Shell", code: props.code }] : props.code;

  const [activeIdx, setActiveIdx] = createSignal(0);
  const current = () => tabs()[activeIdx()] ?? tabs()[0];

  return (
    <div
      class={cn(
        "overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--muted))]/65 p-1 shadow-soft-sm",
        props.class,
      )}
    >
      <div class="flex items-center justify-between gap-2 px-2.5 py-1.5">
        <div class="flex items-center gap-1 overflow-x-auto">
          <For each={tabs()}>
            {(tab, i) => (
              <button
                type="button"
                onClick={() => setActiveIdx(i())}
                class={cn(
                  "min-h-7 cursor-pointer rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
                  activeIdx() === i()
                    ? "bg-[hsl(var(--card))] text-[hsl(var(--foreground))] shadow-soft-sm"
                    : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]",
                )}
              >
                {tab.label}
              </button>
            )}
          </For>
        </div>
        <CopyButton value={current()?.code ?? ""} />
      </div>
      <pre class="overflow-x-auto rounded-xl border border-[hsl(var(--border))]/70 bg-[hsl(var(--card))] p-4 font-mono text-xs leading-relaxed text-[hsl(var(--foreground))]">
        <code>{current()?.code ?? ""}</code>
      </pre>
    </div>
  );
}

export default CodeBlock;
