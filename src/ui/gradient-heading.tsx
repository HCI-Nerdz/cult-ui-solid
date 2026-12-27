import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";
import { Dynamic } from "@solidjs/web";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const headingVariants = cva("tracking-[-0.04em] leading-[1.02] pb-1", {
  variants: {
    variant: {
      default:
        "bg-gradient-to-t from-[hsl(var(--foreground))]/75 to-[hsl(var(--foreground))] bg-clip-text text-transparent",
      secondary:
        "bg-gradient-to-t from-[hsl(var(--muted-foreground))] to-[hsl(var(--foreground))] bg-clip-text text-transparent",
      accent:
        "bg-gradient-to-r from-[hsl(var(--foreground))] via-[hsl(var(--foreground))] to-[hsl(var(--accent-signal,var(--foreground)))] bg-clip-text text-transparent",
      light: "text-[hsl(var(--foreground))]",
    },
    size: {
      xs: "text-base lg:text-lg",
      sm: "text-xl lg:text-2xl",
      md: "text-2xl lg:text-3xl",
      lg: "text-3xl sm:text-4xl lg:text-[2.75rem]",
      xl: "text-4xl sm:text-5xl lg:text-[3.75rem]",
      xxl: "text-5xl sm:text-6xl lg:text-[4.5rem]",
    },
    weight: {
      default: "font-semibold",
      thin: "font-normal",
      semi: "font-semibold",
      bold: "font-bold",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "lg",
    weight: "semi",
  },
});

export interface GradientHeadingProps
  extends VariantProps<typeof headingVariants>,
    JSX.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "p";
  class?: string;
  children?: JSX.Element;
}

export function GradientHeading(props: GradientHeadingProps) {
  const rest = omit(props, "as", "variant", "size", "weight", "class", "children");
  return (
    <Dynamic
      component={props.as ?? "h2"}
      class={cn(headingVariants({ variant: props.variant, size: props.size, weight: props.weight }), props.class)}
      {...rest}
    >
      {props.children}
    </Dynamic>
  );
}

export default GradientHeading;
