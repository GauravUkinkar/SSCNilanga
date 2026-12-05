
"use client";

import { getByTitle } from "@/api/blogsApi";
import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarthi from "@/components/HeaderMarathi";
import Loader from "@/components/Loader";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useCallback, useState } from "react";

const BlogPage = () => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);

  const params = useParams();
  const id = params?.id;

  const fetchBlog = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getByTitle(id);
      setData(response);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchBlog();
    }
  }, [id, fetchBlog]);

  return (
    <>
      {loading && <Loader />}

      <HeaderMarthi />

      {data?.data && (
        <div className="min-h-[1000px] parent py-[90px]">
          <div className="container">
            <div className="w-full rounded-2xl overflow-hidden bg-red-600 aspect-[1600/691] relative">
              <Image
                src={data?.data?.featuredImage}
                alt={data?.data?.title || "Smart City Nilanga Blog Image"}
                className="object-cover"
                fill
                unoptimized
              />
            </div>

            <div className="flex p-4 bg-[var(--accentLight)] mt-4 rounded-2xl items-center justify-between">
              <p>
                Published on :{" "}
                <span className="text-[var(--accent)]">
                  {data?.data?.date}
                </span>
              </p>

              <Link href="/news" className="btn">
                Back
              </Link>
            </div>

            <h1 className="text-xl lg:text-3xl font-bold mt-4">
              {data?.data?.title || "Title not found"}
            </h1>

            <p className="mt-4 border-t pt-4">
              {data?.data?.description || "No description available."}
            </p>
          </div>
        </div>
      )}

      <FooterMarathi />
    </>
  );
};

export default BlogPage;
