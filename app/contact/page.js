"use client";

import LangaugeToggle from "@/components/LangaugeToggle";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import HeaderMarthi from "@/components/HeaderMarathi";
import FooterMarathi from "@/components/FooterMarathi";

const contact = () => {
  return (
    <>
      <HeaderMarthi />
      <LangaugeToggle addr="/contact-en" />
      <div className="parent bg-[#F8F8F8]">
        <div className="container  ">
          <div className="mt-[80px] bg-[#F8F8F8]"></div>
          <Swiper
            slidesPerView={3}
            spaceBetween={30}
            pagination={{ clickable: true }}
            modules={[Pagination]}
            className="mySwiper"
            breakpoints={{
              300: {
                slidesPerView: 1,
                spaceBetween: 10,
              },

              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },

              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
          >
            <SwiperSlide>
              <div className="flex aspect-square min-w-[300px] relative rounded-xl overflow-hidden">
                <Image
                  className="object-cover"
                  src="/contact-1.jpg"
                  alt="Contact 1"
                  fill
                />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="flex aspect-square relative rounded-xl overflow-hidden">
                <Image
                  className="object-cover"
                  src="/contact-2.jpg"
                  alt="Contact 2"
                  fill
                />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="flex aspect-square relative rounded-xl overflow-hidden">
                <Image
                  className="object-cover"
                  src="/contact-3.jpg"
                  alt="Contact 3"
                  fill
                />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="flex aspect-square relative rounded-xl overflow-hidden">
                <Image
                  className="object-cover"
                  src="/contact.4.png"
                  alt="Contact 4"
                  fill
                />
              </div>
            </SwiperSlide>
          </Swiper>

          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 py-8">
            <div className="text-center">
              <h2 className="text-xl font-bold py-3">डाऊनलोड इ-ब्रोशर</h2>

              <div className="bg-white rounded-3xl p-4 shadow-lg">
                <div className="flex flex-col md:flex-row items-center gap-4">
                  <Image
                    src="/contact-5.jpg"
                    alt="Brochure"
                    className="rounded-2xl w-full md:w-[300px] h-auto object-cover"
                    width={300}
                    height={200}
                  />
                  <div className="flex flex-col gap-4 px-2 md:px-5 items-center">
                    <h3 className="font-semibold text-lg">
                      स्मार्ट सिटी निलंगा ई-ब्रोशर
                    </h3>
                    <Link
                      href="https://drive.google.com/file/d/1hReg_DFOCihNhE3dC8AHJJdQH7BTCe-S/view"
                      target="_blank"
                      className="btn w-fit mx-auto md:mx-0"
                    >
                      डाऊनलोड
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-xl font-bold py-3">व्हर्चुअल टूर</h2>
              <div className="bg-white rounded-2xl shadow-lg flex items-center justify-center text-[#bc060c] text-2xl font-bold min-h-[245px]">
                लवकरच येत आहे...
              </div>
            </div>
          </div>

          {/* Google Map Section */}
          <section className="bg-[#F8F8F8] py-10">
            <div className="container mx-auto px-4">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-[#bc060c]">
                  आम्हाला नकाशावर शोधा
                </h2>
                <p className="text-gray-600 mt-2">
                  स्मार्ट सिटी निलंगा, महाराष्ट्र
                </p>
              </div>

              {/* 30-70 Layout */}
              <div className="grid grid-cols-1 md:grid-cols-[30%_70%] gap-5">
                {/* Left Side - Google Map */}
                <div className="w-full h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                  <iframe
                    src="https://www.google.com/maps?cid=10744514676911632236&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="श्री स्वामी समर्थ स्मार्ट सिटी निलंगा"
                  />
                </div>

                {/* Right Side - Image */}
                <div className="w-full h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/Ma.jpeg"
                    alt="स्मार्ट सिटी निलंगा"
                    width={2800}
                    height={900}
                    className="w-full h-full object-cover object-[center_top]"
                    sizes="100vw"
                  />
                </div>
              </div>

              {/* Get Directions */}
              <div className="text-center mt-6">
                <Link
                  href="https://maps.app.goo.gl/qnWYgxwf2sYhBaNJ6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn inline-block"
                >
                  नकाशावर पहा
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
      <div></div>
      <FooterMarathi />
    </>
  );
};

export default contact;
