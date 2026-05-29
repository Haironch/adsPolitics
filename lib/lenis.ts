import Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export const initLenis = (): Lenis => {
  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    touchMultiplier: 2,
    infinite: false,
  });
  return lenisInstance;
};

export const getLenis = (): Lenis | null => lenisInstance;

export const destroyLenis = () => {
  lenisInstance?.destroy();
  lenisInstance = null;
};
