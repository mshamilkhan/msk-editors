import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/fonts.css";
import App from "./App";
import { boot } from "./boot";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Pages saved as ready-made HTML at build time (see scripts/prerender.js) are "hydrated":
// React takes over the HTML that is already on screen instead of drawing it again.
if (boot.prerendered) hydrateRoot(root, app);
else createRoot(root).render(app);
