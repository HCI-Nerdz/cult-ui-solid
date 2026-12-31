import { createSignal, onSettled } from "solid-js";
import { subscribeBeam } from "../lib/beam-driver";
import { cn } from "../lib/utils";

export interface OrganicPerimeterBeamProps {
  /** Corner radius in CSS pixels (clamped to half the shorter box side). */
  radius?: number;
  /** Inset from the host box edges in CSS pixels. */
  inset?: number;
  /** Base stroke width in CSS pixels. */
  strokeWidth?: number;
  /** Nominal orbit duration in seconds. Actual speed breathes organically along edges and bends. */
  durationSec?: number;
  /** Primary beam color (CSS color string). */
  color?: string;
  /** Optional secondary/core highlight color. */
  secondaryColor?: string;
  /** Reactive hover accessor for subtle boost on pointer interaction. */
  hovered?: () => boolean;
  /** Reactive or static active toggle. */
  active?: boolean | (() => boolean);
  /** Optional wrapper class. */
  class?: string;
}

let seedCounter = 0;

function midEdgeFactor(s: number, P: number, Lx: number, Ly: number, Lc: number): number {
  const pos = ((s % P) + P) % P;
  const sideScale = Math.min(1, Math.max(0.32, Ly / Math.max(Lx, 1)));

  // 8 clockwise segments starting from top-left tangent (x + r, y):
  // Top straight
  const b0 = Lx;
  if (pos < b0) {
    const u = b0 > 0 ? pos / b0 : 0.5;
    return Math.pow(Math.max(0, Math.sin(Math.PI * u)), 0.78);
  }
  // Top-right corner
  const b1 = b0 + Lc;
  if (pos < b1) return 0;

  // Right straight
  const b2 = b1 + Ly;
  if (pos < b2) {
    const u = Ly > 0 ? (pos - b1) / Ly : 0.5;
    return Math.pow(Math.max(0, Math.sin(Math.PI * u) * sideScale), 0.78);
  }
  // Bottom-right corner
  const b3 = b2 + Lc;
  if (pos < b3) return 0;

  // Bottom straight
  const b4 = b3 + Lx;
  if (pos < b4) {
    const u = Lx > 0 ? (pos - b3) / Lx : 0.5;
    return Math.pow(Math.max(0, Math.sin(Math.PI * u)), 0.78);
  }
  // Bottom-left corner
  const b5 = b4 + Lc;
  if (pos < b5) return 0;

  // Left straight
  const b6 = b5 + Ly;
  if (pos < b6) {
    const u = Ly > 0 ? (pos - b5) / Ly : 0.5;
    return Math.pow(Math.max(0, Math.sin(Math.PI * u) * sideScale), 0.78);
  }
  // Top-left corner
  return 0;
}

/**
 * Curvature-aware, Google-style organic perimeter edge light for rounded controls & cards.
 * Driven by a shared RAF scheduler with zero Solid re-renders per frame.
 * Expands gracefully toward the middle of straight edges and contracts cleanly around corners.
 */
export function OrganicPerimeterBeam(props: OrganicPerimeterBeamProps) {
  let hostRef: HTMLDivElement | undefined;
  let auraRef: SVGRectElement | undefined;
  let bodyRef: SVGRectElement | undefined;
  let coreRef: SVGRectElement | undefined;

  const seed = (seedCounter++ * 1.61803398875) % (Math.PI * 2);
  const [size, setSize] = createSignal({ w: 0, h: 0 });

  const radius = () => props.radius ?? 16;
  const inset = () => props.inset ?? 1;
  const strokeWidth = () => props.strokeWidth ?? 1.35;
  const primaryColor = () => props.color ?? "hsl(var(--accent-signal, 186 64% 38%))";
  const coreColor = () =>
    props.secondaryColor ?? `color-mix(in srgb, ${primaryColor()} 68%, white)`;
  const isActive = () =>
    typeof props.active === "function" ? props.active() : props.active !== false;

  const rectW = () => Math.max(2, size().w - inset() * 2);
  const rectH = () => Math.max(2, size().h - inset() * 2);
  const clampedR = () => Math.max(0, Math.min(radius(), rectW() / 2, rectH() / 2));

  onSettled(() => {
    if (!hostRef) return;

    let cachedW = 0;
    let cachedH = 0;
    let P = 0;
    let Lx = 0;
    let Ly = 0;
    let Lc = 0.001;
    let s = 0;
    let initializedStart = false;
    let disposed = false;

    const applyDash = (el: SVGRectElement | undefined, len: number, opacity: number) => {
      if (!el || P <= 2) return;
      const clamped = Math.max(1, Math.min(P - 1, len));
      const start = (((s - clamped / 2) % P) + P) % P;
      el.setAttribute("stroke-dasharray", `${clamped.toFixed(2)} ${(P - clamped).toFixed(2)}`);
      el.setAttribute("stroke-dashoffset", `${(-start).toFixed(2)}`);
      el.style.opacity = Math.max(0, Math.min(1, opacity)).toFixed(3);
    };

    const paint = (timeSec: number, reduced: boolean) => {
      if (P <= 2) return;
      const r = clampedR();
      const hoverBoost = props.hovered?.() ? 1.08 : 1.0;
      const hoverOpacityMul = props.hovered?.() ? 1.18 : 1.0;

      if (reduced) {
        s = Lx > 0 ? Lx * 0.5 : P * 0.25;
        const staticLen = Math.min(Lx > 0 ? Lx * 0.45 : P * 0.16, P * 0.16);
        applyDash(auraRef, Math.min(P * 0.38, staticLen * 1.24), 0.14);
        applyDash(bodyRef, staticLen, 0.54);
        applyDash(coreRef, Math.max(8, staticLen * 0.42), 0.38);
        return;
      }

      const m = midEdgeFactor(s, P, Lx, Ly, Lc);
      const breath =
        0.5 + 0.5 * (0.65 * Math.sin(timeSec * 0.32 + seed) + 0.35 * Math.sin(timeSec * 0.52 + seed * 1.7));
      const minLen = Math.max(18, Math.min(P * 0.12, r * 1.6 + 14));
      const maxLen = Math.min(P * 0.24, Math.max(minLen * 1.32, Math.max(Lx, Ly) * 0.4 + minLen * 0.55));
      const bodyLen = Math.min(
        P * 0.32,
        (minLen + (maxLen - minLen) * m * (0.94 + 0.08 * breath)) * hoverBoost,
      );
      const auraLen = Math.min(P * 0.38, bodyLen * 1.24);
      const coreLen = Math.max(8, bodyLen * 0.42);

      applyDash(auraRef, auraLen, (0.10 + 0.08 * m) * hoverOpacityMul);
      applyDash(bodyRef, bodyLen, (0.46 + 0.16 * m) * hoverOpacityMul);
      applyDash(coreRef, coreLen, (0.34 + 0.14 * m) * hoverOpacityMul);
    };

    const recalcPerimeter = (w: number, h: number) => {
      const rw = Math.max(2, w - inset() * 2);
      const rh = Math.max(2, h - inset() * 2);
      const r = Math.max(0, Math.min(radius(), rw / 2, rh / 2));
      Lx = Math.max(0, rw - 2 * r);
      Ly = Math.max(0, rh - 2 * r);
      let total = 0;
      try {
        total = bodyRef?.getTotalLength() ?? 0;
      } catch {
        total = 0;
      }
      P = total > 4 ? total : 2 * Lx + 2 * Ly + 2 * Math.PI * r;
      Lc = Math.max(0.001, (P - 2 * Lx - 2 * Ly) / 4);
      if (!initializedStart) {
        s = Lx > 0 ? Lx * 0.5 : 0;
        initializedStart = true;
      } else if (P > 0) {
        s = ((s % P) + P) % P;
      }
    };

    const measure = () => {
      if (!hostRef) return;
      const box = hostRef.getBoundingClientRect();
      const w = Math.max(0, Math.round(box.width * 2) / 2);
      const h = Math.max(0, Math.round(box.height * 2) / 2);
      if (w === cachedW && h === cachedH) return;
      cachedW = w;
      cachedH = h;
      setSize({ w, h });
      queueMicrotask(() => {
        if (disposed) return;
        recalcPerimeter(w, h);
        const reduced =
          typeof window !== "undefined" &&
          Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
        paint(0, reduced);
      });
    };

    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : undefined;
    ro?.observe(hostRef);

    const unsubscribe = subscribeBeam(hostRef, ({ timeSec, dt, reduced }) => {
      if (disposed || P <= 2) return;
      if (reduced) {
        paint(0, true);
        return;
      }
      if (!isActive()) return;
      const durationSec = Math.max(1.2, props.durationSec ?? 14);
      const m = midEdgeFactor(s, P, Lx, Ly, Lc);
      const speedMul = 0.9 + 0.14 * m + 0.03 * Math.sin(timeSec * 0.42 + seed * 0.8);
      s = (s + (P / durationSec) * speedMul * dt) % P;
      paint(timeSec, false);
    });

    return () => {
      disposed = true;
      ro?.disconnect();
      unsubscribe();
    };
  });

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      class={cn(
        "pointer-events-none absolute inset-0 overflow-visible transition-opacity duration-300",
        isActive() ? "opacity-100" : "opacity-0",
        props.class,
      )}
    >
      {size().w > 2 && size().h > 2 && (
        <svg
          width={size().w}
          height={size().h}
          viewBox={`0 0 ${size().w} ${size().h}`}
          class="pointer-events-none absolute inset-0 overflow-visible"
          aria-hidden="true"
        >
          <rect
            fill="none"
            x={inset()}
            y={inset()}
            width={rectW()}
            height={rectH()}
            rx={clampedR()}
            ry={clampedR()}
            stroke="hsl(var(--border) / 0.72)"
            stroke-width="1"
          />
          <rect
            ref={auraRef}
            fill="none"
            stroke-linecap="round"
            x={inset()}
            y={inset()}
            width={rectW()}
            height={rectH()}
            rx={clampedR()}
            ry={clampedR()}
            stroke={primaryColor()}
            stroke-width={strokeWidth() * 2.1}
            style={{ filter: "blur(2.5px)", opacity: 0 }}
          />
          <rect
            ref={bodyRef}
            fill="none"
            stroke-linecap="round"
            x={inset()}
            y={inset()}
            width={rectW()}
            height={rectH()}
            rx={clampedR()}
            ry={clampedR()}
            stroke={primaryColor()}
            stroke-width={strokeWidth() * 1.08}
            style={{ opacity: 0 }}
          />
          <rect
            ref={coreRef}
            fill="none"
            stroke-linecap="round"
            x={inset()}
            y={inset()}
            width={rectW()}
            height={rectH()}
            rx={clampedR()}
            ry={clampedR()}
            stroke={coreColor()}
            stroke-width={Math.max(0.85, strokeWidth() * 0.72)}
            style={{ opacity: 0 }}
          />
        </svg>
      )}
    </div>
  );
}

export default OrganicPerimeterBeam;
