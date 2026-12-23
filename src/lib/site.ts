import { personalData } from "@/data/personal";

const PRODUCTION_URL = "https://animeshbasak14.netlify.app";
const configured = process.env.NEXT_PUBLIC_SITE_URL;

// A localhost value left over from .env.local must never end up in canonical tags.
export const siteUrl =
  configured?.startsWith("https://") ? configured.replace(/\/$/, "") : PRODUCTION_URL;

export const absoluteUrl = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;

export const personId = `${siteUrl}/#person`;

/** Person schema. Several people share this name, so `sameAs` and affiliation do the disambiguating. */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: personalData.name,
  url: siteUrl,
  image: absoluteUrl("/animesh-basak.jpg"),
  jobTitle: "Ph.D. scholar, Computer Science and Engineering",
  affiliation: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Roorkee" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "National Institute of Technology Arunachal Pradesh" },
  knowsAbout: ["Reinforcement learning", "Autonomous driving", "Sensor fusion", "Uncertainty estimation"],
  sameAs: [personalData.github, personalData.linkedin, personalData.x, personalData.huggingface, personalData.medium],
};

export const breadcrumbJsonLd = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});
