"use client";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HomeMarquee from "@/components/HomeMarquee";
import HomeSlider from "@/components/HomeSlider";
import LangaugeToggle from "@/components/LangaugeToggle";
import Image from "next/image";

export default function Home() {
  const data = [
    { img: "/residential.jpg", title: "Residential" },
    { img: "/commercial.jpg", title: "commercial" },
    { img: "/school.jpg", title: "school" },
    { img: "/hospital.jpg", title: "hospital" },
    { img: "/environment.jpg", title: "environment" },
    { img: "/economic.jpg", title: "economic growth" },
  ];

  return (
    <>
      <Header />


      <LangaugeToggle addr="/" />
      <div className="mt-[80px]"></div>
      <HomeMarquee />

      <HomeSlider />

      <div className="parent min-h-[600px] mt-8 ">
        <div className="container grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 ">
          {data.map((item, index) => (
            <div
              key={index}
              className=" flex flex-col items-center justify-center  "
            >
              <Image src={item.img} alt={item.title} width={300} height={250} />

              <h3 className="mb-4  mt-1 font-[600] capitalize text-[var(--accent)]">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
