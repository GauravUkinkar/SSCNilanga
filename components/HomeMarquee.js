
"use client";

import { getAllBlogs } from "@/app/api/blogsApi";
import React, { useEffect } from "react";
import Marquee from "react-fast-marquee";
import Link from "next/link";

const HomeMarquee = () => {
  const [data, setData] = React.useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await getAllBlogs();

        if (Array.isArray(response)) {
          setData(response);
        } else {
          console.error("Invalid blog API response:", response);
          setData([]);
        }
      } catch (error) {
        console.error("MARQUEE BLOG ERROR:", error);
        setData([]);
      }
    };

    fetchBlogs();
  }, []);

  const validBlogs = data.filter((item) => item?.data?.title);

  return (
    <>
      <div className="w-full z-40">
        <Marquee
          className="bg-[var(--white)] text-[var(--accent)] px-3 py-2 w-full"
          pauseOnHover
        >
          {validBlogs.length > 0 ? (
            validBlogs.slice(-2).map((item) => {
              const blogIndex = data.indexOf(item);

              return (
                <Link
                  key={blogIndex}
                  href={`/news/${blogIndex}`}
                  className="px-5 inline-block"
                >
                  {item.data.title}
                </Link>
              );
            })
          ) : (
            <span className="px-5 inline-block">No news yet</span>
          )}
        </Marquee>
      </div>
    </>
  );
};

export default HomeMarquee;
