
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";

const HomeSlider = () => {
  const slides = [
    {
      image: "/SliderH1.jpeg",
      text: "Yes, here peace and prosperity coexist!",
    },
    {
      image: "/SliderH2.jpg",
      text: "A wise investment that will yield returns in the future.",
    },
    {
      image: "/SliderH3.jpg",
      text: "A city crafted with your child's future at its heart.",
    },
    {
      image: "/SliderH4.jpg",
      text: "Advanced healthcare facility at your doorstep.",
    },
    {
      image: "/SliderH5.jpg",
      text: "A city embraced by nature's green symphony!",
    },
    {
      image: "/SliderH6.jpg",
      text: "Your financial development is Our Guarantee.",
    },
  ];

  return (
    <div className="home-slider h-[600px]">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination]}
        className="mySwiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-[600px]">
              <Image
                src={slide.image}
                alt={`Slider ${index + 1}`}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />

              {/* Text Overlay */}
              <div className="absolute top-0 left-0 w-full h-full bg-black/20 flex items-end justify-center pb-10 px-4">
                <p className="text-white text-xl md:text-3xl font-semibold text-center drop-shadow-lg">
                  {slide.text}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HomeSlider;
