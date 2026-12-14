"use client";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import Slider1 from "../public/SliderH1.jpg";
import Slider2 from "../public/SliderH2.jpg";
import Slider3 from "../public/SliderH3.jpg";
import Slider4 from "../public/SliderH4.png";
import Slider5 from "../public/SliderH5.jpg";
import Slider6 from "../public/SliderH6.jpg";

// import required modules
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";

const HomeSlider = () => {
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
          <div className="w-full h-full relative">
            <Image
              src={Slider1}
              alt="Slider 1"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex bg-black/10  absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">Yes, here peace and prosperity coexist!</div>

        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full relative">
            <Image
              src={Slider2}
              alt="Slider 2"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex bg-black/10  absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">A wise investment that will yield returns in the future.</div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full relative">
            <Image
              src={Slider3}
              alt="Slider 3"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex bg-black/10  absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">A city crafted with your child`s future at its heart.</div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full relative">
            <Image
              src={Slider4}
              alt="Slider 4"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex bg-black/10  absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">Advanced healthcare facility at your doorstep.</div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full relative">
            <Image
              src={Slider5}
              alt="Slider 5"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex bg-black/10  absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">A city embraced by nature`s green symphony!</div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full relative">
            <Image
              src={Slider6}
              alt="Slider 6"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex bg-black/10  absolute top-0 left-0 w-full h-full pb-10 items-end justify-center ">Your financial development is `Our Guarantee`</div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HomeSlider;
