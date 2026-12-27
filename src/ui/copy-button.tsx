import { createSignal } from "solid-js";
import { cn } from "../lib/utils";

export interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  class?: string;
}

export function CopyButton(props: CopyButtonProps) {
  const [copied, setCopied] = createSignal(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(props.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied() ? (props.copiedLabel ?? "Copied") : (props.label ?? "Copy to clipboard")}
      class={cn(
        "inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-2.5 py-1 font-mono text-[11px] font-medium text-[hsl(var(--foreground))] shadow-soft-sm",
        "transition-[background-color,color,transform] duration-150 hover:bg-[hsl(var(--muted))] active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
        props.class,
      )}
    >
      <span aria-hidden="true">{copied() ? "✓" : "⧉"}</span>
      <span>{copied() ? (props.copiedLabel ?? "Copied") : (props.label ?? "Copy")}</span>
    </button>
  );
}

export default CopyButton;
