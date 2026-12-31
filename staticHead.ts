import type { Plugin } from "vite";
import { homePhoto } from "./src/data/homePhoto.ts";
import { SITE_NAME, SITE_URL, pageMeta } from "./src/data/pageMeta.ts";

const PLACEHOLDER = "<!-- page-meta -->";

function escapeHtml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function renderHead(path: string) {
  const { title, description } = pageMeta[path]!;
  const property = (name: string, content: string) =>
    `<meta property="${name}" content="${escapeHtml(content)}" />`;

  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    property("og:type", "website"),
    property("og:site_name", SITE_NAME),
    property("og:title", title),
    property("og:description", description),
    property("og:url", SITE_URL + path),
    property("og:image", `${SITE_URL}/share.png`),
    property("og:image:width", "1200"),
    property("og:image:height", "630"),
    property("og:image:alt", `${SITE_NAME} crest`),
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(path === "/"
      ? [`<link rel="preload" as="image" href="${homePhoto.src}" imagesrcset="${homePhoto.srcSet}" imagesizes="${homePhoto.sizes}" fetchpriority="high" />`]
      : []),
  ].join("\n    ");
}

// Chat apps and social sites read a page's HTML without running its JavaScript.
// This writes one HTML file per route, such as fees.html, with its own tags.
export function staticHead(): Plugin {
  return {
    name: "static-head",
    enforce: "post",
    transformIndexHtml: {
      order: "pre",
      handler: (html, { server }) => server ? html.replace(PLACEHOLDER, () => renderHead("/")) : html,
    },
    generateBundle(_options, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset" || !String(index.source).includes(PLACEHOLDER)) {
        this.error(`index.html must contain ${PLACEHOLDER}`);
      }
      const template = String(index.source);
      for (const path of Object.keys(pageMeta)) {
        const source = template.replace(PLACEHOLDER, () => renderHead(path));
        if (path === "/") index.source = source;
        else this.emitFile({ type: "asset", fileName: `${path.slice(1)}.html`, source });
      }
    },
  };
}
