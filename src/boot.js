// True while the visitor is still on the first page they opened and that page came as
// ready-made HTML (scripts/prerender.js). Its content is already on screen, so the
// fade-in animations skip what's already visible instead of hiding it and showing it again.
export const boot = {
  prerendered: typeof document !== "undefined" && !!document.getElementById("root")?.hasChildNodes(),
  path: typeof window !== "undefined" ? window.location.pathname : "",
};

/** True only for the first page, as it arrived from the server. */
export const onFirstPrerenderedPage = () => boot.prerendered && window.location.pathname === boot.path;
