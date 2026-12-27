import { createEffect, createSignal } from "solid-js";

export interface RollingNumberProps {
  value: number;
  mass?: number;
  stiffness?: number;
  damping?: number;
  precision?: number;
  format?: (value: number) => string;
  class?: string;
}

export function RollingNumber(props: RollingNumberProps) {
  const [displayVal, setDisplayVal] = createSignal(props.value);
  let current = props.value;
  let velocity = 0;

  createEffect(
    () => props.value,
    (target) => {
      if (typeof window === "undefined") {
        current = target;
        setDisplayVal(target);
        return;
      }
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        current = target;
        velocity = 0;
        setDisplayVal(target);
        return;
      }

      const mass = props.mass ?? 0.8;
      const stiffness = props.stiffness ?? 75;
      const damping = props.damping ?? 15;
      let raf = 0;
      let last = performance.now();

      const step = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
        last = now;
        const force = -stiffness * (current - target) - damping * velocity;
        velocity += (force / mass) * dt;
        current += velocity * dt;
        if (Math.abs(target - current) < 0.005 && Math.abs(velocity) < 0.005) {
          current = target;
          velocity = 0;
          setDisplayVal(target);
          return;
        }
        setDisplayVal(current);
        raf = requestAnimationFrame(step);
      };

      raf = requestAnimationFrame(step);
      return () => cancelAnimationFrame(raf);
    },
  );

  const formatted = () => {
    const precision = props.precision ?? 0;
    const num = Number(displayVal().toFixed(precision));
    const fmt = props.format ?? ((n: number) => n.toLocaleString());
    return fmt(num);
  };

  return <span class={props.class}>{formatted()}</span>;
}

export default RollingNumber;
