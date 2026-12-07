import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import { site } from "./content/siteConfig";
import { headTags, jsonLd, notFoundRoute, routes } from "./lib/seo";

/** Usado só no build, por scripts/prerender.mjs: gera o HTML de cada página. */
export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}

export { headTags, jsonLd, notFoundRoute, routes, site };
