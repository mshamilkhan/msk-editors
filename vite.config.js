import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Font files the first screen needs. They are preloaded so the browser downloads them
// together with the CSS instead of after it, which stops the text "jumping" when the
// real fonts arrive (layout shift) and makes the first paint faster.
const PRELOAD_FONTS = [/bebas-neue-latin-400-normal-.*\.woff2$/, /poppins-latin-400-normal-.*\.woff2$/, /poppins-latin-500-normal-.*\.woff2$/];

function preloadFonts() {
  return {
    name: "preload-fonts",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const files = Object.keys(ctx.bundle ?? {}).filter((file) => PRELOAD_FONTS.some((re) => re.test(file)));
        return files.map((file) => ({
          tag: "link",
          attrs: { rel: "preload", href: `/${file}`, as: "font", type: "font/woff2", crossorigin: "" },
          injectTo: "head",
        }));
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadFonts()],
  // Build-time page rendering (scripts/prerender.js) bundles GSAP instead of loading
  // its Node version, which doesn't have the same exports.
  ssr: { noExternal: ["gsap"] },
  build: {
    // Keep all CSS in one file. Some component stylesheets contain site-wide rules
    // (body, img, h2, *), so splitting CSS per page would change how pages look.
    cssCodeSplit: false,
  },
});
