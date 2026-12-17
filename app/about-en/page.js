"use client";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LangaugeToggle from "@/components/LangaugeToggle";
import Image from "next/image";
import React from "react";


const About = () => {
  return (
    <>
      <Header />

      <LangaugeToggle addr="/about" />

      <div className="mt-[60px]"></div>

      <div className="parent py-4">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/about1.jpg" alt="About" width={500} height={400} className="rounded-2xl object-cover"/>
          </div>
          <div className="w-full flex flex-col justify-center items-center">
            <p className="content-p !text-center">
              Shri. Swami Samarth Smart City – Nilanga” is India’s first planned Smart City in rural area. It is an Integrated Township being developed by M/s NVM Infratech Pvt. Ltd., a pioneer in developing sustainable, secure and smart cities to transform the lives of the people residing in developing cities and rural towns across India.
            </p>
          </div>
        </div>
      </div>


      <div className="parent py-4   bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex lg:flex-row-reverse flex-col ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/about2.jpg" alt="About" width={500} height={400} className="rounded-2xl object-cover"/>
          </div>
          <div className="w-full flex flex-col justify-center items-center">
            <p className="content-p !text-center">
              Built across more than 50 acres of land, “Shri. Swami Samarth Smart City – Nilanga” is being developed in the city of Nilanga in Latur district of Maharashtra. The city is coming up in the high growth corridor of the area and is having direct access to National Highway NH 752K. The Smart City is approximately 5 kms from the Nilanga Bus station.
              <br />

              The city boasts of a world-class infrastructure and amenities and is an ideal destination for residential as well as commercial/industrial investments. It provides benefits of a planned city development with regular power supply, clean water and sanitation, high-speed broadband access and a safe and secure surveillance-based gated community.
            </p>
          </div>
        </div>
      </div>



      <div className="parent py-4 ">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/about3.jpg" alt="About" width={500} height={400} className="rounded-2xl object-cover"/>
          </div>
          <div className="w-full flex flex-col justify-center items-center">
            <p className="content-p !text-center">

              This city will enable residents to enjoy a high standard of living for themselves and their families in an eco-friendly environment with lots of greenery and open spaces to live as close as possible to mother nature.
              <br />

              The Smart City will also provide an excellent platform to engage in commercial activities based on local and national economy and provide ample opportunities for employment and entrepreneurship, thereby acting as an engine of growth for that area.
            </p>
          </div>
        </div>
      </div >
      <Footer />

















    </>
  );
};

export default About;
