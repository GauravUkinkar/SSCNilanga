"use client";

import { getAllBlogs } from "@/api/blogsApi";
import React, { useEffect } from "react";
import Marquee from "react-fast-marquee";
import Loader from "./Loader";
import Link from "next/link";

const HomeMarquee = () => {
  const [data, setData] = React.useState([]);
  const [loading, setLoading] = React.useState(false);


  useEffect(() => {

    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const response = await getAllBlogs();
        setData(response);
      } catch (error) {
        console.log(error);
      }
      finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <>

      {loading && (
        <div className="w-full flex items-center justify-center py-4">
          <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      <div className="w-full mt-2 z-40">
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
