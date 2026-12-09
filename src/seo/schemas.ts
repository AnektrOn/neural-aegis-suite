import { SEO_SITE_URL, SEO_OG_IMAGE } from "./site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AEGIS",
    url: SEO_SITE_URL,
    logo: `${SEO_SITE_URL}/favicon.png`,
    description:
      "Suite cognitive et décisionnelle pour dirigeants, fondateurs et équipes : diagnostic gratuit, outils pratiques et lecture de profil.",
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AEGIS",
    url: SEO_SITE_URL,
    inLanguage: ["fr", "en"],
    publisher: { "@type": "Organization", name: "AEGIS", url: SEO_SITE_URL },
  };
}

export function webPageJsonLd(params: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: params.name,
    description: params.description,
    url: params.url,
    inLanguage: "fr",
    isPartOf: { "@type": "WebSite", url: SEO_SITE_URL, name: "AEGIS" },
    primaryImageOfPage: SEO_OG_IMAGE,
  };
}

export function blogPostingJsonLd(params: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  inLanguage: string;
}) {
  const org = organizationJsonLd();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: params.headline,
    description: params.description,
    datePublished: params.datePublished,
    dateModified: params.dateModified ?? params.datePublished,
    author: { "@type": "Person", name: "Léo Conesa" },
    publisher: { "@type": "Organization", name: org.name, url: org.url, logo: org.logo },
    mainEntityOfPage: { "@type": "WebPage", "@id": params.url },
    url: params.url,
    image: SEO_OG_IMAGE,
    inLanguage: params.inLanguage,
  };
}

export function articleJsonLd(params: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  inLanguage: string;
}) {
  const org = organizationJsonLd();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.headline,
    description: params.description,
    datePublished: params.datePublished,
    dateModified: params.dateModified ?? params.datePublished,
    author: { "@type": "Organization", name: org.name, url: org.url },
    publisher: { "@type": "Organization", name: org.name, url: org.url, logo: org.logo },
    mainEntityOfPage: { "@type": "WebPage", "@id": params.url },
    url: params.url,
    image: SEO_OG_IMAGE,
    inLanguage: params.inLanguage,
  };
}

export function faqPageJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Public home offers — keep in sync with landing pricing summary & /pricing. */
export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AEGIS",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SEO_SITE_URL,
    description:
      "Suite décisionnelle pour dirigeants : diagnostic gratuit, cockpit et sparring vocal LOGOS.",
    offers: [
      {
        "@type": "Offer",
        name: "Diagnostic 30 questions",
        price: "0",
        priceCurrency: "EUR",
        url: `${SEO_SITE_URL}/quiz`,
      },
      {
        "@type": "Offer",
        name: "Grande Lecture post-quiz",
        price: "149",
        priceCurrency: "EUR",
        url: `${SEO_SITE_URL}/pricing`,
      },
      {
        "@type": "Offer",
        name: "AEGIS Solo",
        price: "35",
        priceCurrency: "EUR",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "35",
          priceCurrency: "EUR",
          unitText: "MONTH",
        },
        url: `${SEO_SITE_URL}/pricing`,
      },
      {
        "@type": "Offer",
        name: "AEGIS + LOGOS Solo",
        price: "130",
        priceCurrency: "EUR",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "130",
          priceCurrency: "EUR",
          unitText: "MONTH",
        },
        url: `${SEO_SITE_URL}/pricing`,
      },
      {
        "@type": "Offer",
        name: "Cohorte Fondateurs",
        price: "350",
        priceCurrency: "EUR",
        url: `${SEO_SITE_URL}/pricing`,
      },
    ],
    provider: {
      "@type": "Organization",
      name: "Protocole Nomos",
      url: SEO_SITE_URL,
    },
  };
}