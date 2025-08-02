"use client";

import { getAllBlogs } from "@/api/blogsApi";
import React, { use, useEffect } from "react";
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

      {loading && <Loader />}

      {data.length > 0 && <div>


        <Marquee className="bg-[#1a1a1a]  text-white px-1 py-1">
          {data.slice(-2).map((item, index) => (
            <Link key={index} href={`/news/${item.data.title}`} className="px-5">{item.data.title}</Link>
          ))}
        </Marquee>
      </div>}


    </>
  );
};

export default HomeMarquee;
