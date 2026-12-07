
"use client";

import { getAllBlogs } from "@/app/api/blogsApi";
import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarthi from "@/components/HeaderMarathi";
import Loader from "@/components/Loader";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const BlogPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const params = useParams();
  const id = params?.id;

  useEffect(() => {
    if (!id) return;

    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError(false);

        const index = Number(id);

        if (!Number.isInteger(index) || index < 0) {
          throw new Error("Invalid blog ID");
        }

        const blogs = await getAllBlogs();

        if (!Array.isArray(blogs) || !blogs[index]?.data) {
          throw new Error("Blog not found");
        }

        const selectedBlog = blogs[index];

        console.log("BLOG INDEX:", index);
        console.log("SELECTED BLOG:", selectedBlog);

        setData(selectedBlog);
      } catch (err) {
        console.error("BLOG DETAILS ERROR:", err);
        setError(true);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  return (
    <>
      {loading && <Loader />}

      <HeaderMarthi />

      {!loading && data?.data && (
        <div className="min-h-[1000px] parent py-[90px]">
          <div className="container">
            {data.data.featuredImage && (
              <div className="w-full rounded-2xl overflow-hidden bg-red-600 aspect-[1600/691] relative">
                <Image
                  src={data.data.featuredImage}
                  alt={data.data.title || "Smart City Nilanga Blog Image"}
                  className="object-cover"
                  fill
                  unoptimized
                />
              </div>
            )}

            <div className="flex p-4 bg-[var(--accentLight)] mt-4 rounded-2xl items-center justify-between">
              <p>
                Published on :{" "}
                <span className="text-[var(--accent)]">
                  {data.data.date}
                </span>
              </p>

              <Link href="/news" className="btn">
                Back
              </Link>
            </div>

            <h1 className="text-xl lg:text-3xl font-bold mt-4">
              {data.data.title || "Title not found"}
            </h1>

            <p className="mt-4 border-t pt-4">
              {data.data.description || "No description available."}
            </p>
          </div>
        </div>
      )}

      {!loading && (error || !data?.data) && (
        <div className="container py-[150px] text-center">
          <h2 className="text-2xl font-bold">
            बातमी सापडली नाही.
          </h2>

          <Link href="/news" className="btn inline-block mt-5">
            बातम्यांकडे परत जा
          </Link>
        </div>
      )}

      <FooterMarathi />
    </>
  );
};

export default BlogPage;
