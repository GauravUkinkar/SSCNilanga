"use client";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HomeMarquee from "@/components/HomeMarquee";
import HomeSlider from "@/components/HomeSlider";
import Image from "next/image";

export default function Home() {
  const data = [
    { img: "/residential.jpeg", title: "Residential" },
    { img: "/commercial.jpeg", title: "commercial" },
    { img: "/school.jpeg", title: "school" },
    { img: "/hospital.jpeg", title: "hospital" },
    { img: "/environment.jpeg", title: "environment" },
    { img: "/economic.jpeg", title: "economic growth" },
  ];

  return (
    <>
      <Header />


      <div className="mt-[90px]"></div>
      <HomeMarquee />

      <HomeSlider />

      <div className="parent min-h-[600px] mt-8 ">
        <div className="container grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 ">
          {data.map((item, index) => (
            <div
              key={index}
              className=" flex flex-col items-center justify-center  "
            >
              <Image src={item.img} alt={item.title} width={400} height={350} className="rounded-xl"/>

              <h3 className="text-2xl mb-4  mt-1 font-[600] capitalize text-[var(--accent)]">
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
