export const site = {
  name: "Baltic Stonemason Professionals",
  url: "https://balticstonegroup.com.au",
  phone: "(03) 9791 7944",
  tel: "+61397917944",
  email: "info@balticstonegroup.com.au",
  address: "3–5 Patrona St, Dandenong VIC 3175",
};
export const services = [
  {
    slug: "kitchen-benchtops",
    imagePosition: "62% 78%",
    title: "Kitchen benchtops",
    image: "/images/brighton.jpg",
    description:
      "We fabricate and install stone benchtops and islands to suit your kitchen layout, including rectangular and L-shaped designs.",
  },
  {
    slug: "bathroom-vanities",
    imagePosition: "24% 56%",
    title: "Bathroom vanities",
    image: "/images/vanity-wide.jpg",
    description:
      "Custom stone vanity tops, radius edges and stone splashbacks for your bathroom.",
  },
  {
    slug: "fireplaces",
    imagePosition: "82% 56%",
    title: "Fireplaces & hearths",
    image: "/images/BrightonEast_LR-35.jpg",
    description:
      "Stone fireplace surrounds and hearths, made to suit the dimensions and design of your room.",
  },
  {
    slug: "tables-and-bars",
    imagePosition: "50% 50%",
    title: "Tables & bar tops",
    image: "/images/table-top-alt.jpg",
    description:
      "Custom natural stone table tops and bar tops for residential and commercial spaces.",
  },
];
export const projects = [
  {
    slug: "brighton-east",
    title: "Brighton East",
    category: "Kitchen, bathroom & fireplace",
    image: "/images/kitchen-wide.jpg",
    description:
      "A look at Baltic Stone’s kitchen benchtops, bathroom stonework and fireplace surround in Brighton East.",
    images: [
      {
        src: "/images/kitchen-wide.jpg",
        caption: "Kitchen island & benchtops",
      },
      {
        src: "/images/BrightonEast_LR-1.jpg",
        caption: "Bathroom stonework",
        id: "bathroom",
      },
      {
        src: "/images/BrightonEast_LR-35.jpg",
        caption: "Fireplace surround & hearth",
      },
      {
        src: "/images/stone-detail.jpg",
        caption: "A closer look at the finish",
      },
    ],
  },
  {
    slug: "kitchen-design",
    title: "Beautiful and handy kitchen design",
    category: "Residential kitchen stonework",
    image: "/images/project-kitchen-1.jpg",
    description:
      "Explore a kitchen stonework project from the Baltic Stonemason Professionals portfolio.",
    images: [
      { src: "/images/project-kitchen-1.jpg", caption: "Kitchen stonework" },
      {
        src: "/images/project-kitchen-2.jpg",
        caption: "Another view of the kitchen",
      },
    ],
  },
  {
    slug: "kitchen-colour-design",
    title: "Winning kitchen colour design",
    category: "Residential kitchen stonework",
    image: "/images/project-colour-1.jpg",
    description:
      "See kitchen surfaces and stone details from a Baltic Stonemason Professionals project.",
    images: [
      { src: "/images/project-colour-1.jpg", caption: "Kitchen surfaces" },
      {
        src: "/images/project-colour-2.jpg",
        caption: "Stonework and kitchen details",
      },
    ],
  },
];
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    telephone: site.tel,
    email: site.email,
    image: `${site.url}/images/brighton.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "3-5 Patrona St",
      addressLocality: "Dandenong",
      addressRegion: "VIC",
      postalCode: "3175",
      addressCountry: "AU",
    },
    areaServed: "Melbourne",
  };
}
