"use client";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Autoplay, Pagination } from "swiper/modules";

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
        <SwiperSlide >
          <img
            src="/SliderH1.Jpg"
            alt="Slider 1"
            className="w-full h-full object-Cover  "
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">Yes, here peace and prosperity coexist!</div>

        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/SliderH2.Jpg"
            alt="Slider 2"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">A wise investment that will yield returns in the future.</div>
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/SliderH3.jpg"
            alt="Slider 3"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">A city crafted with your child`s future at its heart.</div>
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/SliderH4.Png"
            alt="Slider 4"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">Advanced healthcare facility at your doorstep.</div>
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/SliderH5.jpg"
            alt="Slider 5"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">A city embraced by nature`s green symphony!</div>
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/SliderH6.jpg"
            alt="Slider 6"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full pb-10 items-end justify-center ">Your financial development is `Our Guarantee`</div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HomeSlider;
