import { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "AFTER THAT | Creative, Advertising & AI Video Production Agency — Kochi, Bangalore, Ahmedabad",
  description: "AFTER THAT ENTERTAINMENT LLP is an independent creative, advertising, branding, AI video commercials, and technology agency operating across Kochi, Bangalore, and Ahmedabad.",
  alternates: {
    canonical: "https://www.afterthat.in/",
  },
  openGraph: {
    title: "AFTER THAT | Creative, Advertising & AI Video Production Agency — Kochi, Bangalore, Ahmedabad",
    description: "AFTER THAT ENTERTAINMENT LLP is an independent creative, advertising, branding, AI video commercials, and technology agency operating across Kochi, Bangalore, and Ahmedabad.",
    url: "https://www.afterthat.in/",
    siteName: "AFTER THAT ENTERTAINMENT",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AFTER THAT ENTERTAINMENT — Creative, Branding, Advertising & Digital Agency India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AFTER THAT | Creative, Advertising & AI Video Production Agency — Kochi, Bangalore, Ahmedabad",
    description: "AFTER THAT ENTERTAINMENT LLP is an independent creative, advertising, branding, AI video commercials, and technology agency operating across Kochi, Bangalore, and Ahmedabad.",
    images: ["/og-image.png"],
  },
};

export default function HomePage() {
  const base = "https://www.afterthat.in";
  const organizationId = `${base}/#organization`;
  const films = [
    ["vmet3X0mNnA", "Milma Onam Sadhya Director's Cut", "A director's cut commercial film for Milma, celebrating the Onam Sadhya tradition.", "PT51S"],
    ["eXDZm4cFjZs", "AU Small Finance Bank Diwali", "A Diwali brand film for AU Small Finance Bank, part of its Daily Diaries campaign.", "PT1M31S"],
    ["djSdo-q3yxE", "AU Small Finance Bank Onam", "An Onam brand film for AU Small Finance Bank, part of its Daily Diaries campaign.", "PT1M26S"],
    ["VVgXb5FcRY0", "Keralife Coconut Oil", "A commercial film for Keralife Coconut Oil.", "PT36S"],
    ["ZTb6E-wp9ss", "Turbolux Paints Damp Shield TVC", "A certified television commercial for Turbolux Paints Damp Shield.", "PT33S"],
  ].map(([youtubeId, name, description, duration]) => ({
    "@type": "VideoObject",
    name,
    description,
    duration,
    thumbnailUrl: `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`,
    embedUrl: `https://www.youtube.com/embed/${youtubeId}`,
    url: `https://www.youtube.com/watch?v=${youtubeId}`,
    publisher: { "@id": organizationId },
  }));
  const hubs = [
    ["Kochi", "Kerala"],
    ["Bangalore", "Karnataka"],
    ["Ahmedabad", "Gujarat"],
  ].map(([city, region]) => ({
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${base}/#${city.toLowerCase()}-office`,
    name: `AFTER THAT — ${city}`,
    url: base,
    parentOrganization: { "@id": organizationId },
    address: { "@type": "PostalAddress", addressLocality: city, addressRegion: region, addressCountry: "IN" },
    areaServed: { "@type": "City", name: city },
  }));
  const companyGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "AdvertisingAgency"],
        "@id": organizationId,
        name: "AFTER THAT",
        legalName: "AFTER THAT ENTERTAINMENT LLP",
        url: base,
        founder: { "@type": "Person", name: "Anand Bhairavv" },
        mentions: ["Green Parrot Talkies", "Milma", "AU Small Finance Bank", "Keralife", "Turbolux Paints", "Kakapo", "HappEats", "Dizzire Silk and Sarees", "Milli Flame"],
        areaServed: ["Kochi", "Kerala", "Bangalore", "Karnataka", "Ahmedabad", "Gujarat", "India"],
        knowsAbout: ["Brand Strategy & Identity", "Commercial Ad Films", "AI Video Commercials", "Digital Marketing & Performance", "Website & Custom Software Development", "PR & Brand Experiences"],
      },
      ...hubs,
      ...films,
    ],
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.afterthat.in",
      },
    ],
  };

  return (
    <>
      <link rel="preload" as="image" href="/portfolio/branding/hapeats/cover.webp" fetchPriority="high" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(companyGraph).replace(/</g, "\\u003c") }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
