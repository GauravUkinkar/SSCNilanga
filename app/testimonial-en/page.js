
"use client";

import React, { useRef, useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const testimonials = [
  {
    id: 1,
    name: "Mr. Bhimrao Patil",
    role: "Local Resident, Nilanga",
    initials: "BP",
    review:
      "It is wonderful to see such a well-planned and visionary Smart City project in Nilanga. I believe this is an excellent option for investment and future growth.",
  },
  {
    id: 2,
    name: "Mrs. Vaishali Deshmukh",
    role: "Investor",
    initials: "VD",
    review:
      "The modern facilities, open spaces, and well-organized planning here are truly impressive. I feel this is an ideal project for our family.",
  },
  {
    id: 3,
    name: "Mr. Sagar Kadam",
    role: "Business Professional, Nilanga",
    initials: "SK",
    review:
      "Smart City Nilanga is not just a project; it is a major and positive step towards the development of Nilanga. I appreciate its quality and transparency.",
  },
];

const Page = () => {
  const sliderRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);

  // Duplicate cards for continuous slider movement
  const sliderItems = [...testimonials, ...testimonials];

  const getStep = () => {
    const slider = sliderRef.current;
    if (!slider || !slider.children.length) return 0;

    const card = slider.children[0];
    const styles = window.getComputedStyle(slider);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;

    return card.getBoundingClientRect().width + gap;
  };

  const handleNext = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const step = getStep();
    const originalWidth = slider.scrollWidth / 2;

    if (slider.scrollLeft + step >= originalWidth - 5) {
      slider.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      slider.scrollBy({ left: step, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const step = getStep();
    const originalWidth = slider.scrollWidth / 2;

    if (slider.scrollLeft <= 5) {
      slider.scrollTo({
        left: originalWidth - step,
        behavior: "smooth",
      });
    } else {
      slider.scrollBy({ left: -step, behavior: "smooth" });
    }
  };

  const handleDotClick = (index) => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.scrollTo({
      left: getStep() * index,
      behavior: "smooth",
    });

    setActiveDot(index);
  };

  const handleScroll = () => {
    const step = getStep();
    if (!step || !sliderRef.current) return;

    const index = Math.round(sliderRef.current.scrollLeft / step) % 3;
    setActiveDot(index);
  };

  return (
    <>
      <Header />

      {/* TESTIMONIAL SECTION */}
      <section className="overflow-hidden bg-[#F8F8F8] px-4 py-16 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1400px]">

          {/* SECTION HEADING */}
          <div className="mb-12 mt-15 text-center">
            <div className="mb-4 flex items-center justify-center gap-4">
              <span className="h-[2px] w-12 rounded-full bg-[#BC060C]"></span>
            </div>

            <h1 className="text-3xl font-extrabold text-[#142342] sm:text-4xl lg:text-5xl">
              Customer Testimonials
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#979694] sm:text-base">
              Read about our customers experiences and what they have to say
              about our project.
            </p>
          </div>

          {/* SLIDER */}
          <div className="relative">

            {/* PREVIOUS BUTTON */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="absolute -left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#BC060C]/20 bg-white text-2xl text-[#BC060C] shadow-md transition-all hover:bg-[#BC060C] hover:text-white sm:-left-5 sm:h-12 sm:w-12"
            >
              &#8249;
            </button>

            {/* TESTIMONIAL TRACK */}
            <div
              ref={sliderRef}
              onScroll={handleScroll}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {sliderItems.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="w-full min-w-full snap-start sm:w-[calc(50%-12px)] sm:min-w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] lg:min-w-[calc(33.333%-16px)]"
                >
                  <div className="group relative flex h-full min-h-[310px] flex-col overflow-hidden rounded-2xl border border-[#142342]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#BC060C]/30 hover:shadow-xl sm:p-7">

                    {/* TOP DECORATION */}
                    <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#FCEEEF] transition-all duration-300 group-hover:bg-[#BC060C]/10"></div>

                    {/* QUOTE ICON */}
                    <div className="relative z-10 mb-4 text-5xl font-extrabold leading-none text-[#BC060C]">
                      “
                    </div>

                    {/* REVIEW */}
                    <p className="relative z-10 flex-1 text-[15px] font-medium leading-8 text-[#142342]">
                      {item.review}
                    </p>

                    {/* STARS */}
                    <div className="mb-5 mt-5 flex gap-1 text-xl text-[#BC060C]">
                      {"★★★★★".split("").map((star, i) => (
                        <span key={i}>{star}</span>
                      ))}
                    </div>

                    {/* CUSTOMER DETAILS */}
                    <div className="flex items-center gap-4 border-t border-[#142342]/10 pt-5">

                      {/* INITIAL AVATAR */}
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#BC060C]/20 bg-[#FCEEEF] text-xl font-bold text-[#BC060C]">
                        {item.initials}
                      </div>

                      <div>
                        <h3 className="text-base font-extrabold text-[#BC060C] sm:text-lg">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-sm font-medium text-[#979694]">
                          {item.role}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>

            {/* NEXT BUTTON */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="absolute -right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#BC060C]/20 bg-white text-2xl text-[#BC060C] shadow-md transition-all hover:bg-[#BC060C] hover:text-white sm:-right-5 sm:h-12 sm:w-12"
            >
              &#8250;
            </button>

          </div>

          {/* PAGINATION DOTS */}
          <div className="mt-7 flex items-center justify-center gap-3">
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Go to testimonial ${index + 1}`}
                onClick={() => handleDotClick(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  activeDot === index
                    ? "w-8 bg-[#BC060C]"
                    : "w-3 bg-[#142342]/20 hover:bg-[#BC060C]/50"
                }`}
              />
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Page;
