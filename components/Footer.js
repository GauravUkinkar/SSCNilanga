
"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoCall, IoMailOpenOutline } from "react-icons/io5";

const Footer = () => {
  const Links = [
    {
      Link: "https://www.facebook.com/NVMSmartCities",
      icon: <FaFacebookF />,
      color: "#1877f2",
    },
    {
      Link: "https://www.instagram.com/nvmsmartcities",
      icon: <FaInstagram />,
      color: "#E4405F",
    },
    {
      Link: "https://www.youtube.com/@NVMSmartCities",
      icon: <FaYoutube />,
      color: "#FF0000",
    },
    {
      Link: "https://twitter.com/NvmSmartCities",
      icon: <FaXTwitter />,
      color: "#000000",
    },
  ];

  return (
    <>
      <div className="parent bg-[#692C27]">
        <div className="container !max-w-[1400px]">

          {/* First Row */}
          <div className="flex-col flex justify-center items-center py-8 lg:flex lg:justify-between">

            <div className="flex items-center mb-4 justify-center gap-4 lg:items-start -center">
              <Image
                src={"/logo.png"}
                width={80}
                height={80}
                alt="Smart city logo"
                
              />

              <h2 className="text-2xl font-bold text-[var(--accent2)] lg:text-3xl">
                Shri Swami Samarth Smart City,Nilanga
              </h2>
            </div>

            {/* Social Media Icons */}
            <div className="flex gap-4">
              {Links.map((item, index) => (
                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  key={index}
                  href={item.Link}
                  className="
                    flex items-center justify-center
                    border-2 text-xl
                    bg-white
                    aspect-square rounded-full
                    h-[40px] w-[40px]
                    transition-all duration-300 ease-in-out
                    hover:-translate-y-2
                    hover:scale-110
                    hover:text-white
                    hover:shadow-lg
                    active:scale-95
                  "
                  style={{
                    borderColor: item.color,
                    color: item.color,
                    "--social-color": item.color,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = item.color;
                    e.currentTarget.style.color = "#ffffff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#ffffff";
                    e.currentTarget.style.color = item.color;
                  }}
                >
                  {item.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Second Row */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-4 gap-6 py-8 px-4 bg-[#6b2c24] text-white">

            {/* Contact */}
            <div className="footer-col flex flex-col gap-4 w-full lg:items-start items-center border-r-0 lg:border-r-1 border-gray-300">

              <Link
                href={"tel:+917050705078"}
                className="flex items-center text-white gap-2"
                style={{ fontSize: "14px" }}
              >
                <div className="icon border text-lg aspect-square rounded-full h-[30px] flex items-center justify-center">
                  <IoCall />
                </div>
                7050705078
              </Link>

              <Link
                href={"mailto:info@smartcitynilanga.com"}
                className="flex items-center text-white gap-2"
                style={{ fontSize: "14px" }}
              >
                <div className="icon border text-lg aspect-square rounded-full h-[30px] flex items-center justify-center">
                  <IoMailOpenOutline />
                </div>
                info@smartcitynilanga.com
              </Link>
            </div>

            {/* Site Office */}
            <Link
              href="https://maps.app.goo.gl/8U4wMYC5hdDzdhTL9"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col footer-col gap-2 w-full border-r-0 lg:border-r-1 border-gray-300"
            >
              <h2 className="text-xl font-[700] text-white text-center">
                Site Office
              </h2>

              <h3 className="text-lg font-[700] text-[#f79b1c] text-center">
                Nilanga
              </h3>

              <p className="text-white text-center">
                Shree Swami Samarth Smart City Nilanga, Latur- 413521
              </p>
            </Link>

            {/* Branch Office */}
            <Link
              href="https://maps.app.goo.gl/QuQuMunxpbsLfWV47"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col footer-col gap-2 w-full border-r-0 lg:border-r-1 border-gray-300"
            >
              <h2 className="text-xl font-[700] text-white text-center">
                Branch Office
              </h2>

              <h3 className="text-lg font-[700] text-[#f79b1c] text-center">
                Latur
              </h3>

              <p className="text-white text-center">
                Office no. 9/10, Ishaan Square, Baarshi Ring Road, Latur -413521
              </p>
            </Link>

            {/* Head Office */}
            <div className="flex footer-col gap-2 w-full lg:flex-row flex-col items-center lg:items-start justify-between">

              <Link
                href="https://maps.app.goo.gl/gBMkN1fby53vQSVE6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-2"
              >
                <h2 className="text-xl font-[700] text-white text-center">
                  Head Office
                </h2>

                <h3 className="text-lg font-[700] text-[#f79b1c] text-center">
                  Pune
                </h3>

                <p className="text-white text-center">
                  1016, Nyati Empress, Viman Nagar, Pune- 411014
                </p>
              </Link>

              <Link
                href="https://nvminfratech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-[100px] aspect-square bg-white rounded-md !h-full items-center justify-center relative"
              >
                <Image
                  src={"/nvm logo.png"}
                  alt="NVM Infratech logo"
                  fill
                  className="w-full h-full object-contain"
                />
              </Link>
            </div>
          </div>

          {/* Third Row */}
          <div className="flex items-center justify-between py-4 mt-4 text-xs w-full text-white border-t-1">
            <p>©Copyrights reserved</p>

            <Link href="/termsandcondition">
              <p>Terms & Conditions</p>
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default Footer;
