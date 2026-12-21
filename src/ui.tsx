import { LuX } from "react-icons/lu";
import { useRef, useEffect, type ReactNode, type TouchEvent } from "react";
import { dimensions } from "./data";

declare global {
  interface Window {
    avluImages?: Record<string, string>;
  }
}
export const wideSizes =
  "(max-width: 700px) 145vw, (min-width: 1600px) 1440px, 100vw";
export function Photo({
  id,
  alt = "",
  sizes = "100vw",
  priority = false,
  full = false,
}: {
  id: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  full?: boolean;
}) {
  const [width, height] = dimensions[id];
  const folder = import.meta.env.BASE_URL + "images/";
  const variants = [420, 850]
    .filter((w) => w < width)
    .map((w) => folder + id + "-" + w + ".webp " + w + "w");
  const url = folder + id + ".webp";
  return (
    <img
      width={width}
      height={height}
      src={window.avluImages?.[id] ?? url}
      srcSet={
        window.avluImages || full
          ? undefined
          : [...variants, url + " " + width + "w"].join(", ")
      }
      sizes={full ? undefined : sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
export function Logo() {
  return (
    <svg viewBox="0 0 40 34" fill="currentColor" aria-hidden="true">
      <path d="M0 33 14 1h6L6 33zm9 0L23 1h5L14 33zm9 0L29 8l11 25h-7l-4-10-4 10z" />
    </svg>
  );
}
export function Arrow({ turn = 0 }: { turn?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      style={{ transform: "rotate(" + turn + "deg)" }}
      aria-hidden="true"
    >
      <path
        d="M3 12h18m-7-7 7 7-7 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
      />
    </svg>
  );
}
export function Modal({
  id,
  label,
  close,
  children,
}: {
  id: string;
  label: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      id={id}
      aria-label={label}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <button className="exit" aria-label="Kapat" onClick={close}>
        <LuX aria-hidden="true" />
      </button>
      {children}
    </dialog>
  );
}
export function useSwipe(change: (step: number) => void) {
  const start = useRef<[number, number] | null>(null);
  return {
    onTouchStart: (e: TouchEvent) => {
      const t = e.touches[0];
      start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
    },
    onTouchEnd: (e: TouchEvent) => {
      if (!start.current) return;
      const [x, y] = start.current;
      start.current = null;
      const t = e.changedTouches[0],
        dx = x - t.clientX;
      if (Math.abs(dx) > Math.max(48, Math.abs(y - t.clientY) * 1.6))
        change(Math.sign(dx));
    },
  };
}
export const pad = (n: number) => String(n).padStart(2, "0");
