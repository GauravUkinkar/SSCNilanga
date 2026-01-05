"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IoMenu } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import Popup from "./popup";



const Header = () => {
  const data = [
    {
      title: "Home",
      link: "/home-en",
    },
    {
      title: "About Us",
      link: "/about-en",
    },
    {
      title: "Features",
      link: "/features-en",
    },
    {
      title: "Central Business District",
      link: "/centralbuisnessdistrcit-en",
    },
    {
      title: "News",
      link: "/news-en",
    },
    {
      title: "Contact Us",
      link: "/contact-en",
    },
  ];

  const [nav, setNav] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false); // Add popup state

  const handleEnquireClick = () => setIsPopupOpen(true);
  const handlePopupClose = () => setIsPopupOpen(false);

  return (
    <>
      <div className="parent h-[80px]  bg-[var(--accent2)] fixed top-0 left-0 z-50">
        <div className="container flex items-center justify-between !max-w-[var(--width)]  ">
          <Link href="/">

            <div className="w-[50px] sm:w-[60px] md:w-[80px] aspect-[8/5] relative">

              <Image
                src={"/logo.png"}
                fill
                alt="Smart city logo"
              />
            </div>


          </Link>

          <Link href={"/"} className="flex flex-col items-center">
            <h2 className="text-sm sm:text-lg md:text-4xl font-[700] text-[var(--accent)] ">
              Shri. Swami Samarth Smart City, Nilanga
            </h2>
            <p className="font-[600] text-xs md:text-[20px]">The city of your dreams!</p>
          </Link>

          <span
            className="text-3xl md:text-5xl  text-[var(--accent)] cursor-pointer "
            onClick={() => setNav(!nav)}
          >
            {!nav ? <IoMenu /> : <IoMdClose />}
          </span>
        </div>
      </div>

      <div
        className={`w-full h-[calc(100vh-80px)] transition fixed top-[80px] ${nav ? "right-0" : "-right-full"
          } z-50 bg-white flex items-center justify-center `}
      >
        <div className="flex flex-col justify-center items-center">
          {data.map((item, index) => {
            return (
              <Link
                href={item.link}
                key={index}
                className="text-3xl font-[600] text-[var(--text)] transition hover:text-[var(--accent)] my-4"
                onClick={() => setNav(!nav)}
              >
                {item.title}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="flex fixed right-0 top-[160px] items-center bg-[var(--accent)] px-4 py-2 gap-2 !pl-0 anim rounded-l-lg cursor-pointer"
        onClick={handleEnquireClick}
      >
        <Image src={"/logo.png"} width={50} height={80} alt="Smart city logo" />
        <p className="text-base/4 text-white ">
          Enquire <br /> Now
        </p>
      </div>

    
      {isPopupOpen && (
        <Popup isOpen={isPopupOpen} onClose={handlePopupClose} />
      )}
    </>
  );
};

export default Header;
