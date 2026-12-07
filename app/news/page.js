
"use client";

import { getAllBlogs } from "@/app/api/blogsApi";
import Blogcard from "@/components/blogcard";
import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarthi from "@/components/HeaderMarathi";
import LangaugeToggle from "@/components/LangaugeToggle";
import Loader from "@/components/Loader";
import React, { useEffect, useState } from "react";

const News = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);

        const response = await getAllBlogs();

        if (Array.isArray(response)) {
          setData(response);
        } else {
          console.error("Invalid blog response:", response);
          setData([]);
        }
      } catch (error) {
        console.error("BLOG LIST ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <>
      {loading && <Loader />}

      <HeaderMarthi />

      <LangaugeToggle addr="/news-en" />

      <div className="parent h-[1000px] bg-[var(--accentLight)]">
        <div className="container !py-[200px]">
          <h1 className="text-4xl font-[700] text-center">
            ताज्या बातम्या
          </h1>

          <div className="flex w-full flex-wrap justify-center gap-4 mt-[50px]">
            {data.map((item, index) => {
              const title = item?.data?.title;

              if (!title) return null;

              return (
                <Blogcard
                  key={index}
                  item={item}
                  title={title}
                  des={item?.data?.description}
                  img={item?.data?.featuredImage}
                  link={`/news/${index}`}
                />
              );
            })}
          </div>
        </div>
      </div>

      <FooterMarathi />
    </>
  );
};

export default News;
