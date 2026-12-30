import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { categoryPath, marketplaceCategories } from "@/lib/categories";
import { courses, getCourse } from "@/lib/courses";
import { getProducts } from "@/lib/product-store";
import { getBlogPosts } from "@/lib/blog-store";
import { websiteSolutions } from "@/lib/website-solutions";
import { getProductCollections } from "@/lib/collections-store";

// Dynamic sitemap covering the homepage, the categories hub, every marketplace
// category, every live product, the blog index, and every blog post. Submitted
// to Google Search Console via robots.txt so new products/posts get crawled.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/categories`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/courses`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...courses.map((course) => ({
      url: `${SITE_URL}/courses/${course.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${SITE_URL}/website-design`, changeFrequency: "monthly", priority: 0.9 },
    ...websiteSolutions.map((solution) => ({
      url: `${SITE_URL}/website-design/${solution.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/rwanda-public-holidays`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const products = await getProducts();
  const stocked = new Set(products.map((product) => product.category));
  // Empty shelves are kept out of Google until there is something on them.
  const categoryRoutes: MetadataRoute.Sitemap = marketplaceCategories
    .filter((category) => category.slug !== "courses" && stocked.has(category.category))
    .map((category) => ({
      url: `${SITE_URL}${categoryPath(category)}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await getBlogPosts();
    blogRoutes = posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly",
      priority: 0.6,
    }));
  } catch {
    // Keep the rest of the sitemap if the blog store is unavailable.
  }

  const productRoutes: MetadataRoute.Sitemap = products.filter((product) => !getCourse(product.slug)).map((product) => ({
    url: `${SITE_URL}/products/${product.slug}`,
    lastModified: product.updatedAt ? new Date(product.updatedAt) : now,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  let collectionRoutes: MetadataRoute.Sitemap = [];
  try {
    const collections = await getProductCollections();
    collectionRoutes = collections.map((collection) => ({
      url: `${SITE_URL}/collections/${collection.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    }));
  } catch {
    // Collections are optional; skip them if the store is unavailable.
  }

  return [...staticRoutes, ...categoryRoutes, ...blogRoutes, ...productRoutes, ...collectionRoutes];
}
