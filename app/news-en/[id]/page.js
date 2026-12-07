
import { getAllBlogs } from "@/app/api/blogsApi";
import BlogPage from "./BlogPage";

export const dynamicParams = false;

export async function generateStaticParams() {
  try {
    const blogs = await getAllBlogs();

    if (!Array.isArray(blogs)) {
      throw new Error("Blog API response is not an array");
    }

    const validBlogs = blogs.filter(
      (item) => item?.data?.title
    );

    const params = validBlogs.map((item, index) => ({
      id: String(index),
    }));

    console.log("ENGLISH STATIC ROUTES GENERATED:", params);

    return params;
  } catch (error) {
    console.error("ENGLISH STATIC PARAMS ERROR:", error);
    throw error;
  }
}

export default function Page() {
  return <BlogPage />;
}
