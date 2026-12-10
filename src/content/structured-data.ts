/**
 * Schema.org JSON-LD, built only from facts already on the site (site.ts, copy.ts, projects.ts).
 * Entities get stable @ids so pages can reference the person and business instead of repeating them.
 */
import { SHOW_PRICES, services } from "@/content/copy";
import type { Project } from "@/content/projects";
import { site } from "@/content/site";

/** Bump when case-study content changes. */
const CASE_STUDIES_UPDATED = "2026-12-10";

export const ids = {
  website: `${site.url}/#website`,
  business: `${site.url}/#business`,
  person: `${site.url}/#inaamallah`,
};

/** "From $1,200" -> "1200"; "Custom quote" -> undefined. */
function priceOf(label: string) {
  const m = label.replace(/,/g, "").match(/\$(\d+(?:\.\d+)?)/);
  return m ? m[1] : undefined;
}

/** Site-wide graph for the root layout: WebSite + Person + ProfessionalService. */
export function siteGraph() {
  const offers = services.offers.flatMap((offer) =>
    offer.packages.map((pkg) => {
      const price = SHOW_PRICES ? priceOf(pkg.price) : undefined;
      return {
        "@type": "Offer",
        name: pkg.name,
        ...(price ? { price, priceCurrency: "USD" } : {}),
        description: `${pkg.price}, ${pkg.priceNote}. ${pkg.timeline}.`,
        itemOffered: { "@type": "Service", name: pkg.name, serviceType: offer.label },
      };
    }),
  );
  const carePrice = SHOW_PRICES ? priceOf(services.care.price) : undefined;
  if (carePrice) {
    offers.push({
      "@type": "Offer",
      name: services.care.title,
      price: carePrice,
      priceCurrency: "USD",
      description: services.care.price,
      itemOffered: { "@type": "Service", name: services.care.title, serviceType: "Maintenance" },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: `${site.url}/`,
        name: site.brand,
        inLanguage: "en",
        publisher: { "@id": ids.business },
      },
      {
        "@type": "Person",
        "@id": ids.person,
        name: site.fullName,
        alternateName: [site.name, "Inaamallah"],
        jobTitle: site.role,
        url: `${site.url}/#about`,
        image: `${site.url}/images/inaam.jpeg`,
        worksFor: { "@id": ids.business },
        knowsAbout: ["AI agents", "Chatbots", "Retrieval-augmented generation", "LangGraph", "LangChain", "FastAPI", "LLM evaluation", "Next.js"],
        sameAs: [site.contact.linkedin, site.contact.github],
      },
      {
        "@type": "ProfessionalService",
        "@id": ids.business,
        name: site.brand,
        url: `${site.url}/`,
        description: site.description,
        image: `${site.url}/opengraph-image`,
        logo: `${site.url}/brand/inaamdevs-mark-512.png`,
        email: site.contact.email,
        telephone: `+${site.contact.whatsappNumber}`,
        ...(SHOW_PRICES ? { priceRange: "$450 - $2,500+" } : {}),
        areaServed: "Worldwide",
        address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
        founder: { "@id": ids.person },
        sameAs: [site.contact.linkedin, site.contact.github],
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: offers },
      },
    ],
  };
}

/** Per case study: TechArticle + BreadcrumbList, pointing at the site-wide entities by @id. */
export function caseStudyGraph(p: Project) {
  const url = `${site.url}/work/${p.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: `${p.name}: ${p.kind}`,
        ...(p.built ? { dateCreated: p.built.date } : {}),
        dateModified: CASE_STUDIES_UPDATED,
        description: p.oneLiner,
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        image: `${url}/opengraph-image`,
        author: { "@id": ids.person },
        publisher: { "@id": ids.business },
        isPartOf: { "@id": ids.website },
        keywords: p.tech.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/#projects` },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
    ],
  };
}

/** Safe for a script tag: JSON.stringify never closes </script>, but escape "<" anyway. */
export function jsonLdHtml(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
