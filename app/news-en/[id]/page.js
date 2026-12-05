
import { getAllBlogs } from "@/api/blogsApi";
import BlogPage from "./BlogPage";

export const dynamicParams = false;

export async function generateStaticParams() {
  const blogs = await getAllBlogs();

  return blogs
    .filter((item) => item?.data?.title)
    .map((item) => ({
      id: String(item.data.title),
    }));
}

export default function Page() {
  return <BlogPage />;
}
