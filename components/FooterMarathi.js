
"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoCall, IoMailOpenOutline } from "react-icons/io5";

const FooterMarathi = () => {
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
       <div className="parent bg-[var(--accent2)]">
        <div className="container !max-w-[1400px]">

          {/* First Row */}
          <div className="flex-col flex justify-center items-center py-8 lg:flex lg:justify-between">

            <div className="flex items-center mb-4 justify-center gap-4 lg:items-start">
              <Image
                src="/logo.png"
                width={80}
                height={80}
                alt="Smart city logo"
              />

              <h2 className="text-2xl font-bold text-[var(--white)] lg:text-3xl">
                श्री स्वामी समर्थ स्मार्ट सिटी, निलंगा
              </h2>
            </div>

            {/* Social Media Icons */}
            <div className="flex gap-4">
              {Links.map((item, index) => (
                <Link
                  key={index}
                  href={item.Link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Social media ${index + 1}`}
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
                    backgroundColor: "white",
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
                  <span className="
                    flex items-center justify-center
                    transition-transform duration-300 ease-in-out
                    group-hover:rotate-12
                    group-hover:scale-110
                  ">
                    {item.icon}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Second Row */}
           <div className="w-full grid grid-cols-1 lg:grid-cols-4 gap-6 py-8 px-4 bg-[var(--accent2)] text-white">

            {/* Contact Details */}
            <div className="footer-col flex flex-col gap-4 w-full lg:items-start items-center border-r-0 lg:border-r-1 border-gray-300">

              <Link
                href="tel:+917050705078"
                className="flex items-center text-white gap-2"
                style={{ fontSize: "14px" }}
              >
                <div className="icon border text-lg aspect-square rounded-full h-[30px] flex items-center justify-center">
                  <IoCall />
                </div>
                7050705078
              </Link>

              <Link
                href="mailto:info@smartcitynilanga.com"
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
              className="flex flex-col footer-col gap-2 border-r-0 lg:border-r-1 border-gray-300"
            >
              <h2 className="text-xl font-[700] text-white text-center">
                साईट ऑफिस
              </h2>

              <h3 className="text-lg font-[700] text-[#f79b1c] text-center">
                निलंगा
              </h3>

              <p className="text-white text-center">
                श्री स्वामी समर्थ स्मार्ट सिटी निलंगा, लातूर- ४१३५२१
              </p>
            </Link>

            {/* Branch Office */}
            <Link
              href="https://maps.app.goo.gl/QuQuMunxpbsLfWV47"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col footer-col gap-2 border-r-0 lg:border-r-1 border-gray-300"
            >
              <h2 className="text-xl font-[700] text-white text-center">
                शाखा कार्यालय
              </h2>

              <h3 className="text-lg font-[700] text-[#f79b1c] text-center">
                लातूर
              </h3>

              <p className="text-white text-center">
                ऑफिस नं. ९/१०, ईशान स्क्वेअर,
                बार्शी रिंग रोड, लातूर-४१३५१२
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
                  मुख्य कार्यालय
                </h2>

                <h3 className="text-lg font-[700] text-[#f79b1c] text-center">
                  पुणे
                </h3>

                <p className="text-white text-center">
                  १०१६, न्याती इम्प्रेस,
                  विमान नगर, पुणे- ४११०१४
                </p>
              </Link>

              <Link
                href="https://nvminfratech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center p-4 rounded-lg bg-white"
              >
                <Image
                  src="/nvm logo.png"
                  alt="NVM Infratech logo"
                  width={186}
                  height={147}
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

export default FooterMarathi;
