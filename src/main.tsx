import { StrictMode, startTransition } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import { findRoute } from "./lib/seo";
import "./index.css";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// No build, cada página já vem pronta em HTML e o React só "assume" (hidratação).
// Se o HTML for de outra rota, ou houver filtro na URL (?tipo=), o React monta do zero.
const expected = findRoute(window.location.pathname).path;
if (container.firstElementChild && container.dataset.route === expected && !window.location.search) {
  // Hidratação como transição: o React divide o trabalho em fatias curtas e não trava o celular.
  startTransition(() => {
    hydrateRoot(container, app);
  });
} else {
  container.replaceChildren();
  createRoot(container).render(app);
}
