
"use client";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";

const HomeSliderMarathi = () => {
  const slides = [
    {
      image: "/SliderH2.jpg",
      text: "हो, इथे शांती आणि समृद्धी दोन्ही एकत्र नांदतात!",
    },
    {
      image: "/SliderH1.jpeg",
      text: "योग्य गुंतवणूक तीच जी भविष्यात परतावा देईल",
    },
    {
      image: "/SliderH3.jpg",
      text: "शहर असे जे तुमच्या मुलांचे भविष्य घडवेल",
    },
    {
      image: "/SliderH4.jpg",
      text: "उच्च दर्जाची आरोग्य सुविधा तुमच्या हाकेच्या अंतरावर",
    },
    {
      image: "/SliderH5.jpg",
      text: "हिरवळीने नटलेले पर्यावरणपूरक शहर!",
    },
    {
      image: "/SliderH6.jpg",
      text: "तुमच्या आर्थिक विकासासाठी, ‘आमची गॅरंटी’",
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
                alt={`स्लाइडर ${index + 1}`}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />

              {/* Marathi Text Overlay */}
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

export default HomeSliderMarathi;
