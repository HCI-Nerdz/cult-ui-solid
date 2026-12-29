import { createSignal, onSettled } from "solid-js";
import { cn } from "../lib/utils";

export interface OrganicPerimeterBeamProps {
  /** Corner radius in CSS pixels (clamped to half the shorter box side). */
  radius: number;
  /** Nominal orbit duration in seconds. Actual speed breathes organically along edges and bends. */
  durationSec?: number;
  /** Primary beam color (CSS color string, e.g. hsl(var(--accent-signal))). */
  color: string;
  /** Optional hot central highlight color. */
  coreColor?: string;
  /** Base stroke width in CSS pixels. */
  strokeWidth?: number;
  /** Inset from the host box edges in CSS pixels. */
  inset?: number;
  /** Toggle beam animation and visibility. */
  active?: boolean;
  /** Optional wrapper class. */
  class?: string;
}

function midEdgeFactor(
  s: number,
  P: number,
  Lx: number,
  Ly: number,
  Lc: number,
): number {
  const pos = ((s % P) + P) % P;
  const sideScale = Math.min(1, Math.max(0.28, Ly / Math.max(Lx, 1)));

  // 8 clockwise segments starting from top-edge start (x + r, y):
  // 0: top straight (Lx)
  const b0 = Lx;
  if (pos < b0) {
    const u = b0 > 0 ? pos / b0 : 0.5;
    return Math.pow(Math.sin(Math.PI * u), 0.8);
  }
  // 1: top-right corner arc (Lc)
  const b1 = b0 + Lc;
  if (pos < b1) return 0;

  // 2: right straight (Ly)
  const b2 = b1 + Ly;
  if (pos < b2) {
    const u = Ly > 0 ? (pos - b1) / Ly : 0.5;
    return Math.pow(Math.sin(Math.PI * u) * sideScale, 0.8);
  }
  // 3: bottom-right corner arc (Lc)
  const b3 = b2 + Lc;
  if (pos < b3) return 0;

  // 4: bottom straight (Lx)
  const b4 = b3 + Lx;
  if (pos < b4) {
    const u = Lx > 0 ? (pos - b3) / Lx : 0.5;
    return Math.pow(Math.sin(Math.PI * u), 0.8);
  }
  // 5: bottom-left corner arc (Lc)
  const b5 = b4 + Lc;
  if (pos < b5) return 0;

  // 6: left straight (Ly)
  const b6 = b5 + Ly;
  if (pos < b6) {
    const u = Ly > 0 ? (pos - b5) / Ly : 0.5;
    return Math.pow(Math.sin(Math.PI * u) * sideScale, 0.8);
  }
  // 7: top-left corner arc (Lc)
  return 0;
}

/**
 * Google-style organic perimeter edge light for rounded buttons and cards.
 * Uses a single SVG rounded-rect perimeter with three concentric dash layers
 * (soft bloom aura, luminous body, hot core) that smoothly expand toward the
 * center of straight edges, contract around rounded corners, and breathe subtly
 * with non-repeating harmonic easing.
 */
export function OrganicPerimeterBeam(props: OrganicPerimeterBeamProps) {
  let hostRef: HTMLDivElement | undefined;
  let auraRef: SVGRectElement | undefined;
  let bodyRef: SVGRectElement | undefined;
  let coreRef: SVGRectElement | undefined;

  const [size, setSize] = createSignal({ w: 0, h: 0 });

  const inset = () => props.inset ?? 0.75;
  const strokeWidth = () => props.strokeWidth ?? 1.65;
  const rectW = () => Math.max(0, size().w - inset() * 2);
  const rectH = () => Math.max(0, size().h - inset() * 2);
  const clampedR = () => Math.max(0, Math.min(props.radius, rectW() / 2, rectH() / 2));
  const coreStroke = () =>
    props.coreColor ?? `color-mix(in srgb, ${props.color} 40%, white)`;
  const isActive = () => props.active !== false;

  onSettled(() => {
    if (!hostRef) return;

    let cachedW = 0;
    let cachedH = 0;
    let P = 0;
    let Lx = 0;
    let Ly = 0;
    let Lc = 0;
    let s = 0;
    let t = 0;
    let lastTs = 0;
    let inView = true;
    let rafId = 0;
    let disposed = false;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const measure = () => {
      if (!hostRef) return;
      const rBox = hostRef.getBoundingClientRect();
      const w = Math.max(0, Math.round(rBox.width * 2) / 2);
      const h = Math.max(0, Math.round(rBox.height * 2) / 2);
      if (w === cachedW && h === cachedH) return;
      cachedW = w;
      cachedH = h;
      setSize({ w, h });

      queueMicrotask(() => {
        if (disposed || !bodyRef) return;
        const rw = Math.max(0, w - inset() * 2);
        const rh = Math.max(0, h - inset() * 2);
        const r = Math.max(0, Math.min(props.radius, rw / 2, rh / 2));
        Lx = Math.max(0, rw - 2 * r);
        Ly = Math.max(0, rh - 2 * r);

        let total = 0;
        try {
          total = bodyRef.getTotalLength();
        } catch {
          total = 0;
        }
        P = total > 4 ? total : 2 * Lx + 2 * Ly + 2 * Math.PI * r;
        Lc = Math.max(0, (P - 2 * Lx - 2 * Ly) / 4);

        if (s === 0 && Lx > 0) {
          // Start gently along the top edge center
          s = Lx * 0.5;
        } else if (P > 0) {
          s = ((s % P) + P) % P;
        }

        paintAt(s, 0.5);
      });
    };

    const applyDash = (
      el: SVGRectElement | undefined,
      centerPos: number,
      rawLen: number,
      opacity: number,
    ) => {
      if (!el || P <= 2) return;
      const len = Math.max(1, Math.min(P - 1, rawLen));
      const startPos = (((centerPos - len / 2) % P) + P) % P;
      el.setAttribute("stroke-dasharray", `${len.toFixed(2)} ${(P - len).toFixed(2)}`);
      el.setAttribute("stroke-dashoffset", `${(-startPos).toFixed(2)}`);
      el.setAttribute("opacity", Math.max(0, Math.min(1, opacity)).toFixed(3));
    };

    const paintAt = (centerPos: number, breath: number) => {
      if (P <= 2) return;
      const r = clampedR();
      const m = reduceMotion ? 0.85 : midEdgeFactor(centerPos, P, Lx, Ly, Lc);
      const minLen = Math.max(14, Math.min(P * 0.055, r * 1.35 + 10));
      const maxLen = Math.max(minLen + 4, Math.min(P * 0.30, Math.max(Lx, Ly) * 0.64));
      const dashLen = minLen + (maxLen - minLen) * m * (0.80 + 0.26 * breath);

      applyDash(auraRef, centerPos, dashLen * 1.24, 0.18 + 0.28 * m);
      applyDash(bodyRef, centerPos, dashLen, 0.62 + 0.34 * m);
      applyDash(coreRef, centerPos, dashLen * 0.40, 0.74 + 0.26 * m);
    };

    const tick = (ts: number) => {
      if (disposed) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
      lastTs = ts;

      if (isActive() && inView && !document.hidden && P > 2 && !reduceMotion) {
        t += dt;
        const durationSec = Math.max(1.2, props.durationSec ?? 6.5);
        const m = midEdgeFactor(s, P, Lx, Ly, Lc);
        const breath =
          0.5 +
          0.5 * (0.65 * Math.sin(t * 0.93) + 0.35 * Math.sin(t * 1.51 + 1.2));
        const baseSpeed = P / durationSec;
        const speedMul = 0.62 + 0.60 * m + 0.14 * Math.sin(t * 1.17 + 0.6);
        s = (s + baseSpeed * speedMul * dt) % P;
        paintAt(s, breath);
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : undefined;
    ro?.observe(hostRef);

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inView = entries.some((e) => e.isIntersecting);
            },
            { rootMargin: "120px 0px" },
          )
        : undefined;
    io?.observe(hostRef);

    if (reduceMotion) {
      queueMicrotask(() => paintAt(Lx * 0.5, 0.6));
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
    };
  });

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      class={cn(
        "pointer-events-none absolute inset-0 overflow-visible",
        isActive() ? "opacity-100" : "opacity-0",
        "transition-opacity duration-300",
        props.class,
      )}
    >
      {size().w > 2 && size().h > 2 && (
        <svg
          width={size().w}
          height={size().h}
          viewBox={`0 0 ${size().w} ${size().h}`}
          class="pointer-events-none absolute inset-0 overflow-visible"
        >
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
            stroke={props.color}
            stroke-width={strokeWidth() * 3.1}
            style={{ filter: "blur(4px)" }}
            opacity="0"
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
            stroke={props.color}
            stroke-width={strokeWidth() * 1.25}
            opacity="0"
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
            stroke={coreStroke()}
            stroke-width={strokeWidth() * 0.9}
            opacity="0"
          />
        </svg>
      )}
    </div>
  );
}

export default OrganicPerimeterBeam;
