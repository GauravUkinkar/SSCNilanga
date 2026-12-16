
"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HomeMarquee from "@/components/HomeMarquee";
import HomeSlider2 from "@/components/HomeSlider2";
import Image from "next/image";
import React from "react";

const features = [
  {
    title: "Spacious and secure",
    image: "/feature1.jpg",
    reverse: true,
    background: true,
    points: [
      "First Smart City of Rural India",
      "Grand 50-acres project with All-Inclusive Facilities",
      "High-quality cemented roads furnished with greenery",
      "Gated community with monitored areas and CCTV surveillance",
      "Central command center",
    ],
  },
  {
    title: "Beautiful and well-planned amenities",
    image: "/feature2.jpg",
    reverse: false,
    background: false,
    points: [
      "Beautifully landscaped gardens and open spaces",
      "Decorated clubhouse for society events",
      "High-quality ground and play area for children",
      "Special provisions for senior citizens",
      "Healthy, well-ventilated environment",
      "Eco-friendly walking track",
    ],
  },
  {
    title: "Modern and extensive amenities for residents",
    image: "/feature3.jpg",
    reverse: true,
    background: true,
    points: [
      "Modern and extensive amenities for residents",
      "High-speed Wi-Fi and broadband",
      "Rainwater harvesting",
      "Disaster management and earthquake prevention measures",
    ],
  },
  {
    title: "Outdoor Recreation Grounds",
    image: "/feature4.jpg",
    reverse: false,
    background: false,
    points: [
      "Football",
      "Kabaddi",
      "Lawn Tennis",
      "Basketball",
      "Gymnastics",
      "Skating",
      "Volleyball",
      "Cricket",
    ],
  },
  {
    title: "Indoor Recreation",
    image: "/feature5.jpg",
    reverse: true,
    background: true,
    points: [
      "Gymnasium",
      "Table tennis",
      "Badminton courts",
      "Carrom board",
      "Chess",
      "Snooker/Billiards",
      "Yoga",
      "Swimming Pool",
    ],
  },
  {
    title: "Securing Your Bright Future",
    image: "/feature6.jpg",
    reverse: false,
    background: false,
    points: [
      "National-level CBSE school for quality education in Nilanga",
      "Advanced and Fully Equipped Multi-Specialty Healthcare",
      "E-Transportation & Charging Station",
      "First planned and integrated business centre in Nilanga",
    ],
  },
  {
    title: "City on the Rise, Economy Thriving!",
    image: "/feature7.jpg",
    reverse: true,
    background: true,
    points: [
      "Now is the prime time to seize new economic opportunities",
      "Anticipating significant development in the area",
      "Business district conveniently located near the national highway",
      "Helipad",
    ],
  },
];

const Features = () => {
  return (
    <>
      <Header />

      <div className="mt-[90px]"></div>

      <HomeMarquee />

      <HomeSlider2 />

      {/* Features Sections */}
      {features.map((feature, index) => (
        <section
          key={index}
          className={`py-8 md:py-10 ${
            feature.background ? "bg-[var(--accentLight)]" : "bg-white"
          }`}
        >
          <div
            className={`mx-auto grid w-full max-w-[1100px] grid-cols-1 items-center gap-6 px-5 md:gap-10 lg:grid-cols-2 lg:gap-12 ${
              feature.reverse ? "" : ""
            }`}
          >
            {/* Image */}
            <div
              className={`w-full min-w-0 ${
                feature.reverse
                  ? "order-1 lg:order-2"
                  : "order-1 lg:order-1"
              }`}
            >
              <div className="relative w-full aspect-[5/4] overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div
              className={`flex w-full min-w-0 flex-col items-start justify-center gap-4 ${
                feature.reverse
                  ? "order-2 lg:order-1"
                  : "order-2 lg:order-2"
              }`}
            >
              <h2 className="text-2xl font-bold text-black md:text-3xl">
                {feature.title}
              </h2>

              <ul className="w-full list-none space-y-3 text-gray-600">
                {feature.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 leading-relaxed"
                  >
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="btn mt-2"
                onClick={() =>
                  window.dispatchEvent(new Event("openEnglishPopup"))
                }
              >
                Partner with us
              </button>
            </div>
          </div>
        </section>
      ))}

      <Footer />
    </>
  );
};

export default Features;
