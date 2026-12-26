import type { MetadataRoute } from "next";
import { menus } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
const baseUrl = "https://muenee.vercel.app";
const now = new Date();

const staticPages: MetadataRoute.Sitemap = [
{ url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
{ url: `${baseUrl}/category`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
{ url: `${baseUrl}/menus`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
{ url: `${baseUrl}/recipe`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
];

const categoryPages: MetadataRoute.Sitemap = [
"thai",
"isan",
"noodle",
"dessert",
"drinks",
].map((slug) => ({
url: `${baseUrl}/category/${slug}`,
lastModified: now,
changeFrequency: "weekly",
priority: 0.8,
}));

const uniqueMenuIds = Array.from(new Set(menus.map((menu) => menu.id)));
const recipePages: MetadataRoute.Sitemap = uniqueMenuIds.map((id) => ({
url: `${baseUrl}/recipe/${id}`,
lastModified: now,
changeFrequency: "monthly",
priority: 0.7,
}));

return [...staticPages, ...categoryPages, ...recipePages];
}
