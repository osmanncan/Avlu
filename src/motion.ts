import { useLayoutEffect } from "react";
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const find = (selector: string) =>
  document.querySelector<HTMLElement>(selector)!;
const list = (selector: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(selector));

// Render scroll-linked geometry once per animation frame, outside React's render loop.
export function useMotion(active: string) {
  useLayoutEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const frames = list(".frame"),
      text = list("header,h1,.bar"),
      scenes = list(".cover,.wide,.spread");
    const hero = find(".stage"),
      top = find("#top"),
      dock = find("#dock"),
      footer = find("#footer"),
      caption = find(".caption");
    let pending = 0;
    function update() {
      pending = 0;
      const h = hero.offsetHeight,
        w = document.documentElement.clientWidth,
        mobile = w <= 700;
      const y = Math.max(0, scrollY),
        progress = reduced.matches
          ? 0
          : clamp(y / Math.max(1, top.offsetHeight - h));
      const bounds = scenes.map((el) => el.getBoundingClientRect());
      dock.hidden =
        y < h * 0.8 || footer.getBoundingClientRect().top < h * 0.65;
      hero.inert = y >= (reduced.matches ? h : 2.25 * h);
      if (!hero.inert) {
        const raw = clamp(progress * 1.18),
          p = raw * raw * (3 - 2 * raw);
        const center = mobile ? 0.46 : 0.282,
          side = mobile ? 0.235 : 0.158,
          gap = mobile ? 0.015 : 0.012;
        frames.forEach((el, i) => {
          const d = Math.abs(i - 2);
          const width = d ? side : center + (1 - center) * p;
          const x =
            0.5 -
            width / 2 +
            Math.sign(i - 2) *
              ((center + side) / 2 +
                gap +
                (d - 1) * (side + gap) +
                p * (0.52 + d * 0.055));
          let height = (mobile ? 0.51 : 0.5) - d * (mobile ? 0.086 : 0.074);
          let top = (mobile ? 0.555 : 0.625) - height / 2;
          if (!d) {
            height += (1 - height) * p;
            top *= 1 - p;
          } else top += p * (d === 1 ? -0.16 : 0.18);
          Object.assign(el.style, {
            left: x * w + "px",
            width: width * w + "px",
            top: top * h + "px",
            height: height * h + "px",
          });
          el.inert = d > 0 && p > 0.25;
        });
        text.forEach((el) => {
          el.style.opacity = String(clamp(1 - p * 4));
          el.inert = p >= 0.25;
        });
        caption.style.opacity = String(clamp((progress - 0.74) * 5));
      }
      scenes.forEach((el, i) => {
        const rect = bounds[i];
        if (!rect.height || rect.top > h || rect.bottom < 0) return;
        const k = clamp((h - rect.top) / (h + rect.height));
        const first = el.firstElementChild as HTMLElement;
        const img = el.querySelector("img")!;
        if (el.matches(".cover")) {
          const amount = reduced.matches
            ? 0
            : clamp((rect.top / h - 0.03) * 1.35);
          first.style.clipPath =
            "inset(" + amount * 12 + "% " + amount * 25 + "%)";
          img.style.transform = "scale(" + (1 + amount * 0.24) + ")";
        } else if (el.matches(".wide")) {
          // Move the crop inside the native image instead of scaling the photo.
          const crop = Math.max(
            0,
            (rect.width * img.naturalHeight) / Math.max(1, img.naturalWidth) -
              rect.height,
          );
          const travel = Math.min(48, crop);
          const offset = reduced.matches ? 0 : Math.round((0.5 - k) * travel);
          img.style.objectPosition = "50% calc(50% + " + offset + "px)";
        } else {
          const last = el.lastElementChild as HTMLElement;
          last.style.transform = reduced.matches
            ? "none"
            : "translateY(" + (0.5 - k) * 14 + "%)";
          first.style.clipPath = reduced.matches
            ? "none"
            : "inset(0 " + clamp((rect.top / h - 0.36) * 1.55) * 33 + "% 0 0)";
        }
      });
    }
    function schedule() {
      if (!pending) pending = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, [active]);
}
