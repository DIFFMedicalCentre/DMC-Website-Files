import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

window.history.scrollRestoration = "manual";
const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
const path = window.location.pathname.replace(/\/+$/, "") || "/";
// Hash links can change the selected service card on first render.
if (root.dataset.prerender === path && !window.location.hash) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
