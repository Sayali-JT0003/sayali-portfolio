import React from "react";
import ReactDOM from "react-dom/client";
// Self-hosted fonts (latin only), no Google Fonts request.
// Plus Jakarta Sans + JetBrains Mono 700 are preloaded from /public/fonts in index.html;
// the remaining mono weights load from the bundle (below the fold / small text).
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "@fontsource/jetbrains-mono/latin-400-italic.css";
import "./App.css";
import App from "./App";

const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// The production build pre-renders the page into index.html (scripts/prerender.js),
// so the content is visible before JS loads. Hydrate it if present.
// Boot loader (public/index.html) fades itself out via CSS at ~1.6s; drop the node afterwards.
setTimeout(() => document.getElementById("boot")?.remove(), 2200);

if (container.hasChildNodes() && container.firstElementChild?.tagName !== "NOSCRIPT") {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
