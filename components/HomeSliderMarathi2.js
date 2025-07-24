"use client";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Autoplay, Pagination } from "swiper/modules";

const HomeSliderMarathi2 = () => {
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
            src="/sliderf1.Jpg"
            alt="Slider 1"
            className="w-full h-full object-Cover  "
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">भारतातील पहिली तालुकास्तरिय स्मार्ट सिटी </div>

        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/sliderf2.Jpg"
            alt="Slider 2"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">५० एकर क्षेत्रातील सर्व सोयी सुविधायुक्त भव्य प्रकल्प </div>
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/sliderf3.jpg"
            alt="Slider 3"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">दुतर्फा झाडे असलेले दर्जेदार व प्रशस्त सिमेंट कॉंक्रिट रोड </div>
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/sliderf4.jpg"
            alt="Slider 4"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">सुरक्षित व नियंत्रित सिंगल गेट एंट्रएंन्स</div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HomeSliderMarathi2;
