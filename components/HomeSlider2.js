
"use client";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import Slider1 from "../public/sliderf1.jpg";
import Slider2 from "../public/sliderf2.jpg";
import Slider3 from "../public/sliderf3.jpg";
import Slider4 from "../public/sliderf4.jpg";

// import required modules
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";

const HomeSlider2 = () => {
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
        <SwiperSlide>
          <Image
            src={Slider1}
            alt="Slider 1"
            className="w-full h-full object-cover"
          />
          <div className="flex  text-[var(--accent2)] absolute top-0 left-0 w-full h-full items-end justify-center pb-10">
            Yes, here peace and prosperity coexist!
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <Image
            src={Slider2}
            alt="Slider 2"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10">
            A wise investment that will yield returns in the future.
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <Image
            src={Slider3}
            alt="Slider 3"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/10 absolute top-0 left-0 w-full h-full items-end justify-center pb-10">
            A city crafted with your child`s future at its heart.
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <Image
            src={Slider4}
            alt="Slider 4"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/10 absolute top-0 left-0 w-full h-full items-end justify-center pb-10">
            Advanced healthcare facility at your doorstep.
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HomeSlider2;
