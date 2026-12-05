
"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";

const Blogcard = (props) => {
  console.log("BLOG CARD LINK:", props.link);

  return (
    <div className="bg-white shadow-lg rounded-2xl w-[350px] min-h-[400px] p-4 flex flex-col gap-2">

      <div className="h-[200px] w-[320px] bg-red-500 rounded-lg relative overflow-hidden">
        <Image
          src={props.img}
          alt={props.title || "Blog Image"}
          className="!object-cover"
          fill
          unoptimized
        />
      </div>

      <div className="flex flex-col h-[45%] justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="font-[600] line-clamp-1 text-xl text-[var(--accent)]">
            {props.title}
          </h2>

          <p className="mb-4 line-clamp-2">
            {props.des}
          </p>
        </div>

        <Link
          href={props.link || "/news"}
          className="btn w-fit"
        >
          {props.linkText || "Read More"}
        </Link>
      </div>

    </div>
  );
};

export default Blogcard;
