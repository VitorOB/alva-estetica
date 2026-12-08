import {
  business,
  nav,
  pages,
  responsible,
  site,
  treatments,
  type PageSeo,
  type Photo,
  type Treatment,
} from "../content/siteConfig";
import type { FiguraId } from "./fios-meta";
import { imageSrcSet, ogImageUrl, widthSets } from "./images";
import { isFilled } from "./text";

/* ───────────── Rotas ───────────── */

export interface RouteInfo {
  path: string;
  seo: PageSeo;
  /** Nome curto para a trilha (breadcrumb) */
  label: string;
  /**
   * Imagem principal: pré-carregada no <head>, com o mesmo srcset/sizes da página.
   * Uma foto, ou a imagem estática de uma figura em fios (AVIF de public/figuras/).
   */
  lcp?: { photo?: Photo; figura?: FiguraId; sizes: string; media?: string };
  treatment?: Treatment;
  index: boolean;
}

const label = (to: string) => nav.find((item) => item.to === to)?.label ?? "";

/** Valores de `sizes` usados nas fotos principais (precisam bater com os componentes). */
export const lcpSizes = {
  home: "(min-width: 1440px) 540px, (min-width: 768px) 40vw, 100vw",
  treatment: "(min-width: 768px) 50vw, 100vw",
};

export const routes: RouteInfo[] = [
  {
    path: "/",
    seo: pages.home.seo,
    label: business.shortName,
    // No celular a figura fica abaixo da dobra (o LCP é o título): só pré-carrega no computador
    lcp: { figura: "perfil", sizes: lcpSizes.home, media: "(min-width: 768px)" },
    index: true,
  },
  { path: "/tratamentos", seo: pages.treatments.seo, label: label("/tratamentos"), index: true },
  ...treatments.map<RouteInfo>((t) => ({
    path: `/tratamentos/${t.slug}`,
    seo: { title: t.seo.title, description: t.seo.description, ogImage: t.photo },
    label: t.name,
    lcp: { photo: t.photo, sizes: lcpSizes.treatment },
    treatment: t,
    index: true,
  })),
  { path: "/a-clinica", seo: pages.clinic.seo, label: label("/a-clinica"), index: true },
  { path: "/avaliacao", seo: pages.evaluation.seo, label: label("/avaliacao"), index: true },
  { path: "/contato", seo: pages.contact.seo, label: label("/contato"), index: true },
];

export const notFoundRoute: RouteInfo = {
  path: "/404",
  seo: pages.notFound.seo,
  label: pages.notFound.title,
  index: false,
};

export function findRoute(pathname: string): RouteInfo {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return routes.find((route) => route.path === clean) ?? notFoundRoute;
}

export const absoluteUrl = (path: string) => `${site.url}${path === "/" ? "/" : path}`;

/* ───────────── JSON-LD (schema.org), gerado do siteConfig ───────────── */

const clinicId = `${site.url}/#clinica`;
const websiteId = `${site.url}/#site`;

function clinicNode(): Record<string, unknown> {
  const address: Record<string, unknown> = {
    "@type": "PostalAddress",
    addressLocality: business.city,
    addressRegion: business.state,
    addressCountry: "BR",
  };
  if (isFilled(business.street)) address.streetAddress = business.street;
  if (isFilled(business.postalCode)) address.postalCode = business.postalCode;

  const node: Record<string, unknown> = {
    "@type": business.schemaType,
    "@id": clinicId,
    name: business.name,
    description: business.description,
    url: absoluteUrl("/"),
    image: ogImageUrl(pages.home.seo.ogImage.src, site.url),
    telephone: `+${business.whatsapp.replace(/\D/g, "")}`,
    address,
    areaServed: { "@type": "City", name: business.city },
    hasMap: business.mapsUrl,
  };
  if (business.schemaType !== "HealthAndBeautyBusiness") {
    node.medicalSpecialty = `https://schema.org/${business.medicalSpecialty}`;
    node.availableService = treatments.map((t) => ({
      "@type": "MedicalProcedure",
      name: t.name,
      url: absoluteUrl(`/tratamentos/${t.slug}`),
    }));
  } else {
    node.makesOffer = treatments.map((t) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: t.name, url: absoluteUrl(`/tratamentos/${t.slug}`) },
    }));
  }
  if (isFilled(business.email)) node.email = business.email;
  if (isFilled(business.instagram) && business.instagram !== "https://www.instagram.com/") node.sameAs = [business.instagram];
  if (isFilled(responsible.name.replace(/^Dra?\.\s*/, ""))) {
    node.employee = { "@type": "Person", name: responsible.name, jobTitle: responsible.role };
  }
  return node;
}

function breadcrumbNode(route: RouteInfo): Record<string, unknown> {
  const items = [{ name: business.shortName, path: "/" }];
  if (route.treatment) items.push({ name: label("/tratamentos"), path: "/tratamentos" });
  items.push({ name: route.label, path: route.path });
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function jsonLd(route: RouteInfo): string {
  const url = absoluteUrl(route.path);
  const graph: Record<string, unknown>[] = [
    { "@type": "WebSite", "@id": websiteId, url: absoluteUrl("/"), name: business.name, inLanguage: site.lang, publisher: { "@id": clinicId } },
    clinicNode(),
    {
      "@type": route.treatment ? "MedicalWebPage" : "WebPage",
      "@id": `${url}#pagina`,
      url,
      name: route.seo.title,
      description: route.seo.description,
      isPartOf: { "@id": websiteId },
      about: route.treatment ? { "@id": `${url}#procedimento` } : { "@id": clinicId },
      inLanguage: site.lang,
    },
  ];
  if (route.treatment) {
    const t = route.treatment;
    graph.push({
      "@type": "MedicalProcedure",
      "@id": `${url}#procedimento`,
      name: t.name,
      description: t.summary,
      image: ogImageUrl(t.photo.src, site.url),
      howPerformed: t.session.description.join(" "),
      preparation: t.careBefore.join(" "),
      followup: t.careAfter.join(" "),
    });
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#duvidas`,
      mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  if (route.path !== "/" && route.index) graph.push(breadcrumbNode(route));
  // "<" escapado: nada no conteúdo consegue fechar a tag <script>.
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

/* ───────────── <head> ───────────── */

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

interface HeadData {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogImage: string;
  ogImageAlt: string;
}

function headData(route: RouteInfo): HeadData {
  return {
    title: route.seo.title,
    description: route.seo.description,
    canonical: absoluteUrl(route.path),
    robots: route.index ? "index, follow, max-image-preview:large" : "noindex, follow",
    ogImage: ogImageUrl(route.seo.ogImage.src, site.url),
    ogImageAlt: route.seo.ogImage.alt,
  };
}

/** Pré-carrega a foto principal com o mesmo srcset e sizes que a página usa. */
function preloadTag(route: RouteInfo): string {
  if (!route.lcp) return "";
  const { photo, figura, sizes, media } = route.lcp;
  const [type, srcset] = figura
    ? ["image/avif", [480, 960].map((w) => `/figuras/${figura}-${w}.avif ${w}w`).join(", ")]
    : photo
      ? ["image/webp", imageSrcSet(photo.src, widthSets.hero)]
      : ["", ""];
  if (!srcset) return "";
  return `<link rel="preload" as="image" type="${type}" imagesrcset="${escapeHtml(srcset)}" imagesizes="${sizes}"${
    media ? ` media="${media}"` : ""
  } fetchpriority="high" />`;
}

/** Tags do <head> em HTML, gravadas no arquivo de cada página na pré-renderização. */
export function headTags(route: RouteInfo): string {
  const data = headData(route);
  const tags = [
    `<title>${escapeHtml(data.title)}</title>`,
    `<meta name="description" content="${escapeHtml(data.description)}" />`,
    `<meta name="robots" content="${data.robots}" />`,
    route.index ? `<link rel="canonical" href="${data.canonical}" />` : "",
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:site_name" content="${escapeHtml(business.name)}" />`,
    `<meta property="og:title" content="${escapeHtml(data.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(data.description)}" />`,
    `<meta property="og:url" content="${data.canonical}" />`,
    `<meta property="og:image" content="${escapeHtml(data.ogImage)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(data.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(data.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(data.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(data.ogImage)}" />`,
    preloadTag(route),
  ];
  return tags.filter(Boolean).join("\n    ");
}

/** Atualiza o <head> ao navegar entre páginas no navegador. */
export function applyHead(route: RouteInfo): void {
  const data = headData(route);
  document.title = data.title;

  const setMeta = (attr: "name" | "property", key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = content;
  };
  setMeta("name", "description", data.description);
  setMeta("name", "robots", data.robots);
  setMeta("property", "og:title", data.title);
  setMeta("property", "og:description", data.description);
  setMeta("property", "og:url", data.canonical);
  setMeta("property", "og:image", data.ogImage);
  setMeta("property", "og:image:alt", data.ogImageAlt);
  setMeta("name", "twitter:title", data.title);
  setMeta("name", "twitter:description", data.description);
  setMeta("name", "twitter:image", data.ogImage);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (route.index) {
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = data.canonical;
  } else {
    canonical?.remove();
  }

  const ld = document.getElementById("json-ld");
  if (ld) ld.textContent = jsonLd(route);
}
