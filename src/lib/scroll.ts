import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(next: Lenis | null): void {
  lenis = next;
}

export function jumpToTop(): void {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

export function scrollToTop(): void {
  if (lenis) lenis.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

export function scrollToElement(
  el: HTMLElement | null | undefined,
  block: "start" | "end" = "start",
): void {
  if (!el) return;
  if (!lenis) {
    el.scrollIntoView({ behavior: "smooth", block });
    return;
  }
  const offset = block === "end" ? el.offsetHeight - window.innerHeight : 0;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const aim = (duration: number, tries: number) =>
    lenis?.scrollTo(el, {
      duration,
      offset,
      onComplete: () => {
        const miss = el.getBoundingClientRect().top - margin + offset;
        if (tries && Math.abs(miss) > 4) aim(0.5, tries - 1);
      },
    });
  aim(1.4, 3);
}
