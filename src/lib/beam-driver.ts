export interface BeamFrameInfo {
  timeSec: number;
  dt: number;
  reduced: boolean;
}

type FrameCallback = (info: BeamFrameInfo) => void;

interface Entry {
  el: Element;
  cb: FrameCallback;
  visible: boolean;
}

const entries = new Map<Element, Entry>();
let rafId = 0;
let lastTs = 0;
let elapsedSec = 0;
let observer: IntersectionObserver | null = null;
let visibilityBound = false;

function isReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
  );
}

function ensureObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === "undefined") return null;
  if (!observer) {
    observer = new IntersectionObserver(
      (list) => {
        for (const item of list) {
          const entry = entries.get(item.target);
          if (entry) entry.visible = item.isIntersecting;
        }
        ensureRunning();
      },
      { rootMargin: "120px 0px" },
    );
  }
  return observer;
}

function onVisibilityChange() {
  if (document.hidden) {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTs = 0;
  } else {
    ensureRunning();
  }
}

function hasVisibleEntry(): boolean {
  for (const entry of entries.values()) {
    if (entry.visible) return true;
  }
  return false;
}

function step(ts: number) {
  rafId = 0;
  if (entries.size === 0 || document.hidden || isReducedMotion() || !hasVisibleEntry()) {
    lastTs = 0;
    return;
  }

  if (!lastTs) lastTs = ts;
  const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
  lastTs = ts;
  elapsedSec += dt;

  const info: BeamFrameInfo = { timeSec: elapsedSec, dt, reduced: false };
  for (const entry of entries.values()) {
    if (entry.visible) entry.cb(info);
  }

  rafId = requestAnimationFrame(step);
}

function ensureRunning() {
  if (typeof window === "undefined") return;
  if (rafId || entries.size === 0 || document.hidden || isReducedMotion() || !hasVisibleEntry()) {
    return;
  }
  lastTs = 0;
  rafId = requestAnimationFrame(step);
}

/**
 * Shared single-RAF scheduler for all `OrganicPerimeterBeam` instances.
 * Automatically pauses when off-screen, when the document is hidden, or
 * when the user prefers reduced motion.
 */
export function subscribeBeam(el: Element, cb: FrameCallback): () => void {
  if (typeof window === "undefined") return () => {};

  if (!visibilityBound) {
    document.addEventListener("visibilitychange", onVisibilityChange);
    visibilityBound = true;
  }

  const reduced = isReducedMotion();
  const entry: Entry = { el, cb, visible: typeof IntersectionObserver === "undefined" };
  entries.set(el, entry);

  if (reduced) {
    cb({ timeSec: 0, dt: 0, reduced: true });
  } else {
    const io = ensureObserver();
    if (io) io.observe(el);
    else ensureRunning();
  }

  return () => {
    entries.delete(el);
    observer?.unobserve(el);
    if (entries.size === 0 && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
      lastTs = 0;
    }
  };
}
