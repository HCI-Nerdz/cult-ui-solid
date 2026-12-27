import * as Switch from "@kobalte/core/switch";
import { cn } from "../lib/utils";

export interface HaloSwitchProps {
  label: string;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  class?: string;
}

export function HaloSwitch(props: HaloSwitchProps) {
  return (
    <Switch.Root
      checked={props.checked}
      defaultChecked={props.defaultChecked}
      onChange={props.onChange}
      disabled={props.disabled}
      class={cn("inline-flex cursor-pointer items-center gap-3 select-none disabled:opacity-50", props.class)}
    >
      <Switch.Input class="peer sr-only" />
      <Switch.Control class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-0.5 shadow-soft-sm transition-colors duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[hsl(var(--ring))] data-[checked]:border-transparent data-[checked]:bg-[hsl(var(--accent-signal,var(--primary)))]">
        <Switch.Thumb class="h-5 w-5 rounded-full bg-[hsl(var(--card))] shadow-soft-sm transition-transform duration-200 data-[checked]:translate-x-5 motion-reduce:transition-none" />
      </Switch.Control>
      <div class="flex flex-col">
        <Switch.Label class="text-sm font-medium text-[hsl(var(--foreground))]">{props.label}</Switch.Label>
        {props.description && (
          <Switch.Description class="text-xs text-[hsl(var(--muted-foreground))]">
            {props.description}
          </Switch.Description>
        )}
      </div>
    </Switch.Root>
  );
}

export default HaloSwitch;
