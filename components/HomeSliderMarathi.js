"use client";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Autoplay, Pagination } from "swiper/modules";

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
          <img
            src="/SliderH1.Jpg"
            alt="Slider 1"
            className="w-full h-full object-Cover  "
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">हो, इथे शांती आणि समृद्धी दोन्ही एकत्र नांदतात!</div>

        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/SliderH2.Jpg"
            alt="Slider 2"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">योग्य गुंतवणूक तीच जी भविष्यात परतावा देईल</div>
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/SliderH3.jpg"
            alt="Slider 3"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">शहर असे जे तुमच्या मुलांचे भविष्य घडवेल</div>
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/SliderH4.Png"
            alt="Slider 4"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">उच्च दर्जाची आरोग्य सुविधा तुमच्या हाकेच्या अंतरावर </div>
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/SliderH5.jpg"
            alt="Slider 5"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full items-end justify-center pb-10 ">हिरवळीने नटलेले पर्यावरणपूरक शहर!</div>
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/SliderH6.jpg"
            alt="Slider 6"
            className="w-full h-full object-cover"
          />
          <div className="flex bg-black/50 absolute top-0 left-0 w-full h-full pb-10 items-end justify-center ">तुमच्या आर्थिक विकासासाठी, ‘आमची गॅरंटी’</div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HomeSliderMarathi;
