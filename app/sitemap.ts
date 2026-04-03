import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://bertrandsolutionterrassement.fr";

  const pages = [
    "",
    "/services",
    "/contact",
    "/terrassement",
    "/assainissement",
    "/piscine",
    "/realisations",
    "/devis",

    "/terrassement-grasse",
    "/terrassement-seranon",
    "/terrassement-nice",

    "/assainissement-grasse",
    "/assainissement-seranon",

    "/piscine-grasse",
    "/piscine-seranon",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: page === "" ? 1 : 0.8,
  }));

  // return [
  //   {
  //     url: baseUrl,
  //     lastModified: new Date(),
  //     changeFrequency: "weekly",
  //     priority: 1,
  //   },
  //   {
  //     url: `${baseUrl}/services`,
  //     lastModified: new Date(),
  //     changeFrequency: "weekly",
  //     priority: 0.8,
  //   },
  //   {
  //     url: `${baseUrl}/contact`,
  //     lastModified: new Date(),
  //   },
  // ];
}
