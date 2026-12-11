"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IoMenu } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";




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
    {
      title: "Faq",
      link: "/faq-en"
    },
    {
      title: "Testimonial",
      link: "/testimonial-en"
    },
  ];

  const [nav, setNav] = useState(false);
  const handleEnquireClick = () =>
    window.dispatchEvent(new CustomEvent("openEnglishPopup"));

  return (
    <>
      <div className="parent h-[80px]  bg-[var(--accent2)] fixed top-0 left-0 z-50">
        <div className="container flex items-center justify-between !max-w-[var(--width)]  ">
          <Link href="/">

            <div className="w-[80px] sm:w-[80px] md:w-[80px] aspect-[8/7] relative">

              <Image
                src={"/logo.png"}
                fill
                alt="Smart city logo"
              />
            </div>


          </Link>



          <Link href={"/"} className="flex flex-col items-center">
            <h2 className="text-center font-[600] text-[clamp(14px,3.5vw,36px)] text-[var(--white)]">
              Shri. Swami Samarth Smart City, Nilanga
            </h2>

            <p className="text-center font-[600] text-[clamp(11px,1.5vw,20px)] text-[var(--text)]">
              The city of your dreams!
            </p>
          </Link>

          <span
            className="text-3xl md:text-5xl  text-[var(--white)] cursor-pointer "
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
        <div className="flex flex-col justify-center items-center text-center text-[clamp(1.5rem,4vw,3rem)]">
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

      <div className="flex fixed right-0 top-[160px] items-center bg-[var(--accent2)] px-4 py-2 gap-2 !pl-0 anim rounded-l-lg cursor-pointer"
        onClick={handleEnquireClick}
      >
        <Image src={"/logo.png"} width={50} height={80} alt="Smart city logo" />
        <p className="text-base/4 text-white ">
          Enquire <br /> Now
        </p>
      </div>
    </>
  );
};

export default Header;
