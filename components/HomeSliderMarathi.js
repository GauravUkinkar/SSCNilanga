"use client";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import Slider1 from "../public/SliderH1.jpg";
import Slider2 from "../public/SliderH2.jpg";
import Slider3 from "../public/SliderH3.jpg";
import Slider4 from "../public/SliderH4.png";
import Slider5 from "../public/SliderH5.jpg";
import Slider6 from "../public/SliderH6.jpg";

const HomeSliderMarathi = () => {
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
          <div className="w-full h-full relative">
            <Image
              src={Slider1}
              alt="Slider 1"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">हो, इथे शांती आणि समृद्धी दोन्ही एकत्र नांदतात!</div>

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
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">योग्य गुंतवणूक तीच जी भविष्यात परतावा देईल</div>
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
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">शहर असे जे तुमच्या मुलांचे भविष्य घडवेल</div>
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
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">उच्च दर्जाची आरोग्य सुविधा तुमच्या हाकेच्या अंतरावर </div>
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
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">हिरवळीने नटलेले पर्यावरणपूरक शहर!</div>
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
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full pb-10 items-end justify-center ">तुमच्या आर्थिक विकासासाठी, ‘आमची गॅरंटी’</div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HomeSliderMarathi;
