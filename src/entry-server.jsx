// Build step only (never sent to visitors): renders one page to HTML in Node.
// scripts/prerender.js calls render() for every page in public/sitemap.xml and saves the
// result, so Google and other crawlers get the full text without running JavaScript.
import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router";
import { Helmet } from "react-helmet";
import { AppRoutes } from "./App";

export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );
  let html = "";
  for await (const chunk of prelude) html += chunk;
  const helmet = Helmet.renderStatic();
  const head = ["title", "meta", "link", "script"].map((key) => helmet[key].toString()).join("");
  return { html, head };
}
