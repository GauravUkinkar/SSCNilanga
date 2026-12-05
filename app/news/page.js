
"use client";

import { getAllBlogs } from "@/api/blogsApi";
import Blogcard from "@/components/blogcard";
import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarthi from "@/components/HeaderMarathi";
import LangaugeToggle from "@/components/LangaugeToggle";
import Loader from "@/components/Loader";
import React, { useEffect, useState } from "react";

const News = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await getAllBlogs();
      setData(response);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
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
            {data.map((item, index) => (
              <Blogcard
                key={index}
                item={item}
                title={item.data.title}
                des={item.data.description}
                img={item.data.featuredImage}
                link={`/news/${encodeURIComponent(item.data.title)}`}
              />
            ))}
          </div>
        </div>
      </div>

      <FooterMarathi />
    </>
  );
};

export default News;
