import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

export const fadeInUp = (element: Element | string, delay = 0) =>
  gsap.fromTo(
    element,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.8, delay, ease: "power3.out" }
  );

export const staggerFadeInUp = (elements: Element[] | string, stagger = 0.12) =>
  gsap.fromTo(
    elements,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.8, stagger, ease: "power3.out" }
  );

export const createScrollReveal = (
  trigger: Element | string,
  animation: gsap.TweenVars,
  scrollTriggerConfig?: ScrollTrigger.Vars
) =>
  gsap.fromTo(trigger, { opacity: 0, y: 50 }, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: "power3.out",
    ...animation,
    scrollTrigger: {
      trigger,
      start: "top 85%",
      once: true,
      ...scrollTriggerConfig,
    },
  });
