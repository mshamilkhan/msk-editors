import { useLayoutEffect } from "react";
import "./reveal.css";
import { onFirstPrerenderedPage } from "../../boot";

/**
 * Fades up every element marked `data-reveal` inside `scopeRef` as it scrolls into view.
 * Uses the browser's IntersectionObserver instead of GSAP ScrollTrigger: no layout
 * measuring on load, and no animation library in the home page's JavaScript.
 */
export default function useReveal(scopeRef) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = scope.querySelectorAll("[data-reveal]");
    const show = (el) => {
      el.setAttribute("data-reveal", "shown");
      observer.unobserve(el);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && show(entry.target));
        // If the visitor jumped past some elements (e.g. clicked a link further down),
        // show those too, as GSAP did, so nothing stays hidden above the screen.
        scope.querySelectorAll('[data-reveal="hidden"]').forEach((el) => {
          if (el.getBoundingClientRect().bottom < 0) show(el);
        });
      },
      // start when the element's top passes 88% of the screen height
      { rootMargin: "0px 0px -12% 0px" },
    );
    const firstPage = onFirstPrerenderedPage();
    els.forEach((el) => {
      // On a ready-made page the visitor can already see this element: leave it shown.
      if (firstPage && el.getBoundingClientRect().top < window.innerHeight * 0.88) {
        el.setAttribute("data-reveal", "shown");
        return;
      }
      el.setAttribute("data-reveal", "hidden");
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      els.forEach((el) => el.setAttribute("data-reveal", ""));
    };
  }, [scopeRef]);
}
