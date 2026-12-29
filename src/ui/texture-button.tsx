import type { JSX, ValidComponent } from "@solidjs/web";
import { omit } from "solid-js";
import * as ButtonPrimitive from "@kobalte/core/button";
import type { PolymorphicProps } from "@kobalte/core/polymorphic";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const buttonVariantsOuter = cva(
  "group inline-flex bg-origin-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--background))] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border border-black/15 bg-gradient-to-b from-[hsl(var(--primary))]/85 to-[hsl(var(--primary))] p-[1px] transition-[transform,box-shadow] duration-200 active:scale-[0.99] motion-reduce:active:scale-100",
        accent:
          "border border-black/10 bg-gradient-to-b from-[hsl(var(--accent-signal,var(--primary)))]/85 to-[hsl(var(--accent-signal,var(--primary)))] p-[1px] transition-[transform,box-shadow] duration-200 active:scale-[0.99] motion-reduce:active:scale-100",
        destructive:
          "border border-black/10 bg-gradient-to-b from-red-300/90 to-red-500 p-[1px] transition-[transform,box-shadow] duration-200 active:scale-[0.99] motion-reduce:active:scale-100 dark:border-neutral-950 dark:from-red-300/90 dark:to-red-500",
        secondary:
          "border border-[hsl(var(--border))] bg-gradient-to-b from-[hsl(var(--card))] to-[hsl(var(--secondary))] p-[1px] transition-[transform,box-shadow] duration-200 active:scale-[0.99] motion-reduce:active:scale-100",
        minimal:
          "border border-[hsl(var(--border))] bg-[hsl(var(--card))]/80 p-[1px] transition-[transform,box-shadow] duration-200 active:scale-[0.99] motion-reduce:active:scale-100",
        icon: "rounded-full border border-black/10 bg-white/50 p-[1px] transition-[transform,box-shadow] duration-200 hover:bg-gradient-to-t hover:from-neutral-100 active:bg-neutral-200 dark:border-neutral-950 dark:bg-neutral-600/50 dark:hover:from-neutral-700 dark:hover:to-neutral-600",
        ghost: "border border-transparent bg-transparent p-0",
      },
      size: {
        sm: "rounded-[10px]",
        default: "rounded-[12px]",
        lg: "rounded-[14px]",
        icon: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export const innerDivVariants = cva(
  "inline-flex w-full h-full items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,color,box-shadow] duration-150",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-b from-[hsl(var(--primary))]/90 to-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-[0_1px_0_rgba(255,255,255,0.22)_inset] group-hover:brightness-105",
        accent:
          "bg-gradient-to-b from-[hsl(var(--accent-signal,var(--primary)))]/95 to-[hsl(var(--accent-signal,var(--primary)))] text-[hsl(var(--accent-on-signal,var(--primary-foreground)))] shadow-[0_1px_0_rgba(255,255,255,0.24)_inset] group-hover:brightness-105",
        destructive:
          "bg-gradient-to-b from-red-400/90 to-red-600 text-white shadow-[0_1px_0_rgba(255,255,255,0.22)_inset] group-hover:brightness-105",
        secondary:
          "bg-gradient-to-b from-[hsl(var(--card))] to-[hsl(var(--muted))] text-[hsl(var(--foreground))] shadow-[0_1px_0_rgba(255,255,255,0.4)_inset] dark:shadow-[0_1px_0_rgba(255,255,255,0.06)_inset] group-hover:from-[hsl(var(--card))] group-hover:to-[hsl(var(--card))]",
        minimal:
          "bg-[hsl(var(--card))] text-[hsl(var(--foreground))] group-hover:bg-[hsl(var(--muted))]",
        icon: "rounded-full bg-gradient-to-b from-white to-neutral-50/50 text-[hsl(var(--foreground))] group-active:bg-neutral-200 dark:from-neutral-800 dark:to-neutral-700/50 dark:group-active:bg-neutral-800",
        ghost:
          "bg-transparent text-[hsl(var(--muted-foreground))] group-hover:bg-[hsl(var(--muted))] group-hover:text-[hsl(var(--foreground))]",
      },
      size: {
        sm: "min-h-8 rounded-[9px] px-3 py-1.5 text-xs",
        default: "min-h-10 rounded-[11px] px-4 py-2 text-sm",
        lg: "min-h-11 rounded-[13px] px-6 py-2.5 text-sm",
        icon: "min-h-10 min-w-10 rounded-full p-2",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export type TextureButtonProps<T extends ValidComponent = "button"> =
  ButtonPrimitive.ButtonRootProps<T> &
  VariantProps<typeof buttonVariantsOuter> & {
    class?: string;
    innerClass?: string;
    children?: JSX.Element;
  };

export function TextureButton<T extends ValidComponent = "button">(
  props: PolymorphicProps<T, TextureButtonProps<T>>,
) {
  const rest = omit(props as TextureButtonProps, "variant", "size", "class", "innerClass", "children");
  return (
    <ButtonPrimitive.Root
      class={cn(buttonVariantsOuter({ variant: props.variant, size: props.size }), props.class)}
      {...rest}
    >
      <span class={cn(innerDivVariants({ variant: props.variant, size: props.size }), props.innerClass)}>
        {props.children}
      </span>
    </ButtonPrimitive.Root>
  );
}

export default TextureButton;
