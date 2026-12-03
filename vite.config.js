import { defineConfig } from "vite";
import { workPages } from "./src/portfolioData.js";
import { renderPageMetadata } from "./src/structuredData.js";

export default defineConfig({
  plugins: [{
    name: "portfolio-page-metadata",
    transformIndexHtml(html, context) {
      if (!context.server) return html;

      const pathname = new URL(context.originalUrl ?? context.path, "http://localhost").pathname;
      const route = pathname.replace(/^\/+|\/+$/g, "");
      return renderPageMetadata(html, workPages.find((page) => page.path === route));
    },
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const index = bundle["index.html"];
        if (!index || index.type !== "asset" || typeof index.source !== "string") {
          this.error("Portfolio HTML template was not generated.");
        }

        const template = index.source;
        index.source = renderPageMetadata(template);
        for (const page of workPages) {
          this.emitFile({
            type: "asset",
            fileName: `${page.path}/index.html`,
            source: renderPageMetadata(template, page),
          });
        }
      },
    },
  }],
});
