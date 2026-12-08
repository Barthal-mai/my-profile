import { logoDesigns, projects, wordpressWork } from "./portfolioData.js";

const siteUrl = "https://barthalmaimasih.netlify.app/";
const personId = `${siteUrl}#person`;
const websiteId = `${siteUrl}#website`;
const name = "Barthal Mai Masih";
const profileTitle = `${name} | Frontend & UI/UX Engineer`;
const profileDescription = "Portfolio of Barthal Mai Masih, a senior software engineer specializing in frontend development and UI/UX design.";

const person = {
  "@type": "Person",
  "@id": personId,
  name,
  url: siteUrl,
  image: new URL("profile.jpg", siteUrl).href,
  jobTitle: "Senior Software Engineer",
  sameAs: [
    "https://www.linkedin.com/in/barthal-masih-1061961b4/",
    "https://github.com/barthalmasih",
  ],
};

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  name: `${name} Portfolio`,
  url: siteUrl,
  inLanguage: "en",
  publisher: { "@id": personId },
};

const collections = {
  projects: projects.map(({ title, description, website, technologies, schemaType = "SoftwareApplication" }) => ({
    "@type": schemaType,
    name: title,
    description,
    ...(website && { url: website }),
    ...(technologies.length > 0 && { keywords: technologies }),
  })),
  "web-design": wordpressWork.map(([name, url, description]) => ({
    "@type": "WebSite",
    name,
    url,
    description,
  })),
  "logo-design": logoDesigns.map(([file, name, website]) => ({
    "@type": "ImageObject",
    name,
    contentUrl: new URL(`logos/${encodeURIComponent(file)}`, siteUrl).href,
    ...(website && { url: website }),
  })),
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

export function renderPageMetadata(html, page) {
  const title = page ? `${page.title} | ${name}` : profileTitle;
  const description = page?.description ?? profileDescription;
  const url = page ? new URL(`${page.path}/`, siteUrl).href : siteUrl;
  const items = page ? collections[page.path] : [];
  const mainEntity = page
    ? {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item,
        })),
      }
    : { "@id": personId };
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      website,
      {
        "@type": page ? "CollectionPage" : "ProfilePage",
        "@id": `${url}#page`,
        url,
        name: page?.title ?? name,
        description,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        mainEntity,
      },
    ],
  };

  return html.replace("<!-- portfolio-metadata -->", () => [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll("<", "\\u003c")}</script>`,
  ].join("\n    "));
}
