
import { getAllBlogs } from "@/app/api/blogsApi";

const BASE_URL = "https://smartcitynilanga.com";

export const revalidate = 3600;
export const dynamic = "force-static";

export default async function sitemap() {
  try {
    const response = await getAllBlogs();

    const blogs = Array.isArray(response) ? response : [];

    const staticPages = [
      "",
      "/news-en",
      "/about",
      "/contact",
      "/terms-and-conditions",
    ];

    const staticUrls = staticPages.map((page) => ({
      url: `${BASE_URL}${page}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: page === "" ? 1 : 0.8,
    }));

    const blogUrls = blogs
      .map((item, index) => {
        const blog = item?.data;

        if (!blog?.title) return null;

        const updatedDate =
          blog.updatedAt || blog.creationDate;

        const lastModified = updatedDate
          ? new Date(updatedDate)
          : null;

        return {
          url: `${BASE_URL}/news-en/${index}`,
          ...(lastModified &&
          !isNaN(lastModified.getTime())
            ? { lastModified }
            : {}),
          changeFrequency: "weekly",
          priority: 0.7,
        };
      })
      .filter(Boolean);

    return [...staticUrls, ...blogUrls];
  } catch (error) {
    console.error("SITEMAP GENERATION ERROR:", error);
    throw error;
  }
}
