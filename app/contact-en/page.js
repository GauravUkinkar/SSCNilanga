"use client";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LangaugeToggle from "@/components/LangaugeToggle";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

const contact = () => {
  return (
    <>
      <Header />
      <LangaugeToggle addr="/contact" />
      <div className="parent bg-[#0d034109] ">
        <div className="container ">
      <div className="mt-[75px] bg-[#F8F8F8]"></div>

          <Swiper
            slidesPerView={3}
            spaceBetween={30}
            pagination={{ clickable: true }}
            modules={[Pagination]}
            className="mySwiper  "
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
              <h2 className="text-xl font-bold py-3">Download E-Brochure</h2>
              <p className="text-gray-500 pb-3">
                Click the link below to download E-brochure
              </p>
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
                      Smart City Nilanga E-Brochure
                    </h3>
                    <Link
                      href="https://drive.google.com/file/d/1hReg_DFOCihNhE3dC8AHJJdQH7BTCe-S/view"
                      target="_blank"
                      className="btn w-fit mx-auto md:mx-0"
                    >
                      Download
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-xl font-bold py-3">Virtual Tour</h2>
              <p className="text-gray-500 pb-3">
                Click the link below to start virtual tour
              </p>
              <div className="bg-white rounded-2xl shadow-lg flex items-center justify-center text-[#bc060c] text-2xl font-bold min-h-[245px]">
                Coming Soon...
              </div>
            </div>
          </div>

          {/* Google Map Section */}
          <section className="bg-[#F8F8F8] py-10">
            <div className="container mx-auto px-4">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-[#bc060c]">
                  Find Us on Map
                </h2>
                <p className="text-gray-600 mt-2">
                  Visit Smart City Nilanga, Maharashtra
                </p>
              </div>

              <div className="w-full h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <iframe
                  src="https://www.google.com/maps?q=18.1258753,76.750966&z=14&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Smart City Nilanga Location"
                />
              </div>

              <div className="text-center mt-5">
                <Link
                  href="https://www.google.com/maps/place/Nilanga,+Maharashtra+413521/@18.1127722,76.7561697,14z"
                  target="_blank"
                  className="btn inline-block"
                >
                  Get Directions
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
      <div></div>
      <Footer />
    </>
  );
};

export default contact;
