import { GYPSY_JAZZ_HUB, SITE_NAME, SITE_ORIGIN, SITE_TAGLINE } from "@/lib/site";

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
export const LOGO_URL = `${SITE_ORIGIN}/booking/assets/logo-rm-striped.svg`;

export type LdNode = Record<string, unknown>;
export type LdPage = { type?: string; name?: string; description?: string };

export function organizationNode(): LdNode {
  return {
    "@type": "NonprofitOrganization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    logo: { "@type": "ImageObject", url: LOGO_URL },
    email: "info@romanimusic.com",
    address: { "@type": "PostalAddress", addressLocality: "Amsterdam", addressCountry: "NL" },
    sameAs: [GYPSY_JAZZ_HUB],
  };
}

export function websiteNode(): LdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    description: SITE_TAGLINE,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/** One linked @graph for a page: Organization, WebSite, the page and its main entity. */
export function siteGraph(path = "/", entity?: LdNode, page: LdPage = {}) {
  const clean = path === "/" ? "/" : path.replace(/\/+$/, "");
  const url = `${SITE_ORIGIN}${clean}`;
  const pageNode: LdNode = {
    "@type": page.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
  };
  if (page.name) pageNode.name = page.name;
  if (page.description) pageNode.description = page.description;
  if (clean === "/") pageNode.about = { "@id": ORG_ID };
  const graph: LdNode[] = [organizationNode(), websiteNode(), pageNode];
  if (entity) {
    const id = entity["@id"] as string | undefined;
    if (id) {
      pageNode.mainEntity = { "@id": id };
      graph.push({ ...entity, mainEntityOfPage: { "@id": `${url}#webpage` } });
    }
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
