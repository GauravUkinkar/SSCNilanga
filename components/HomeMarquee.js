"use client";

import { getAllBlogs } from "@/api/blogsApi";
import React, { useEffect } from "react";
import Marquee from "react-fast-marquee";
import Link from "next/link";

const HomeMarquee = () => {
  const [data, setData] = React.useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await getAllBlogs();
        setData(response);
      } catch (error) {
        console.log(error);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <>
      <div className="w-full z-40">
        <Marquee className="bg-[#1a1a1a] text-white px-3 py-2 w-full" pauseOnHover>
          {data?.length > 0 ? (
            data.slice(-2).map((item, index) => (
              <Link key={index} href={`/news/${encodeURIComponent(item?.data?.title || "")}`} className="px-5 inline-block">
                {item?.data?.title || "Untitled"}
              </Link>
            ))
          ) : (
            <span className="px-5 inline-block">No news yet</span>
          )}
        </Marquee>
      </div>

    </>
  );
};

export default HomeMarquee;
