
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
    <footer className="parent bg-[var(--accent2)] text-white">
      <div className="container !max-w-[1400px]">

        {/* First Row - Company Name and Social Icons */}
        <div className="flex flex-col items-center justify-center pt-7 pb-12 text-center">

          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
            श्री स्वामी समर्थ स्मार्ट सिटी, निलंगा
          </h2>

          {/* Social Media Icons */}
          <div className="flex justify-center items-center gap-4 mt-4">
            {Links.map((item, index) => (
              <Link
                key={index}
                href={item.Link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Social media ${index + 1}`}
                className="
                  flex items-center justify-center
                  border-2 text-xl bg-white
                  rounded-full h-10 w-10
                  transition-all duration-300
                  hover:-translate-y-1 hover:scale-110
                  hover:text-white hover:shadow-lg
                "
                style={{
                  borderColor: item.color,
                  color: item.color,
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

        {/* Second Row - Contact and Office Details */}
        <div
          className="
            grid grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-[1.15fr_1fr_1fr_1.15fr]
            w-full text-white
            px-3 sm:px-4 pb-6
          "
        >

          {/* Contact Details */}
          <div
            className="
              flex flex-col items-center justify-center
              gap-4 py-6
              border-b border-gray-400
              sm:border-r sm:border-b-0
              lg:items-start lg:pl-4
            "
          >
            <Link
              href="tel:+917050705078"
              className="flex items-center gap-2 text-sm"
            >
              <span className="
                flex items-center justify-center
                border rounded-full h-[30px] w-[30px]
                text-lg shrink-0
              ">
                <IoCall />
              </span>
              7050705078
            </Link>

            <Link
              href="mailto:info@smartcitynilanga.com"
              className="flex items-center gap-2 text-sm"
            >
              <span className="
                flex items-center justify-center
                border rounded-full h-[30px] w-[30px]
                text-lg shrink-0
              ">
                <IoMailOpenOutline />
              </span>
              info@smartcitynilanga.com
            </Link>
          </div>

          {/* Site Office */}
          <Link
            href="https://maps.app.goo.gl/qnWYgxwf2sYhBaNJ6"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex flex-col items-center justify-center
              text-center gap-2 py-6 px-4
              border-b border-gray-400
              sm:border-b-0
              lg:border-r
            "
          >
            <h2 className="text-xl font-bold">
              साईट ऑफिस
            </h2>

            <h3 className="text-lg font-bold text-[#f79b1c]">
              निलंगा
            </h3>

            <p className="text-sm leading-6">
              श्री स्वामी समर्थ स्मार्ट सिटी निलंगा,
              लातूर- ४१३५२१
            </p>
          </Link>

          {/* Branch Office */}
          <Link
            href="https://maps.app.goo.gl/QuQuMunxpbsLfWV47"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex flex-col items-center justify-center
              text-center gap-2 py-6 px-4
              border-b border-gray-400
              sm:border-r sm:border-b-0
              lg:border-r
            "
          >
            <h2 className="text-xl font-bold">
              शाखा कार्यालय
            </h2>

            <h3 className="text-lg font-bold text-[#f79b1c]">
              लातूर
            </h3>

            <p className="text-sm leading-6">
              ऑफिस नं. ९/१०, ईशान स्क्वेअर,
              बार्शी रिंग रोड, लातूर- ४१३५१२
            </p>
          </Link>

          {/* Head Office and Logo */}
          <div
            className="
              flex flex-col
              items-center justify-center
              gap-4 py-6 px-3
              lg:flex-row
            "
          >
            <Link
              href="https://maps.app.goo.gl/gBMkN1fby53vQSVE6"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex flex-col items-center
                text-center gap-2
                flex-1 w-full
              "
            >
              <h2 className="text-xl font-bold">
                मुख्य कार्यालय
              </h2>

              <h3 className="text-lg font-bold text-[#f79b1c]">
                पुणे
              </h3>

              <p className="text-sm leading-6">
                १०१६, न्याती इम्प्रेस,
                विमान नगर, पुणे- ४११०१४
              </p>
            </Link>

            {/* NVM Logo */}
            <Link
              href="https://nvminfratech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center justify-center
                bg-white rounded-lg p-2
                w-[100px] h-[100px]
                lg:w-[100px] lg:h-[120px]
                shrink-0
              "
            >
              <Image
                src="/nvm logo.png"
                alt="NVM Infratech logo"
                width={150}
                height={110}
                className="w-full h-full object-contain"
              />
            </Link>
          </div>

        </div>

        {/* Third Row - Copyright and Links */}
        <div
          className="
            flex flex-col sm:flex-row
            items-center justify-between
            gap-4 py-4 px-3
            mt-1 text-xs text-white
            border-t border-gray-400
          "
        >
          <p className="text-center">
            ©Copyrights reserved
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">

            <Link
              href="/termsandcondition"
              className="transition-colors hover:text-[#f79b1c]"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#f79b1c]"
            >
              Privacy Policy
            </Link>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default FooterMarathi;
