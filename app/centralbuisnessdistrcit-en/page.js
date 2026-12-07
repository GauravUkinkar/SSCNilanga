"use client";
import React from "react";
import LangaugeToggle from "@/components/LangaugeToggle";
import Image from "next/image";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const centralbuisnessdistrcit = () => {
  return (
    <>
      <Header />
      <LangaugeToggle addr="/centralbuisnessdistrcit" />
      <div className="mt-[60px]"></div>
      <h1 className="text-5xl text-center font-bold mt-[120px] mb-[40px]">
        Central Buiseness District
      </h1>

      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse  ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/cbd1.jpg" alt="CBD" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-center">
            <div className="flex flex-col justify-center items-start gap-2">
              <h2 className="text-2xl font-bold"> Commercial Activity Hub </h2>

              <ul>
                <li> Food Processing and Packaging units </li>
                <li> Cold Storage units </li>
                <li> Private Market Yard and Warehousing </li>
                <li> Logistics and Transportation </li>
                <li> MSME Cluster </li>
              </ul>

              <button
                type="button"
                className="btn"
                onClick={() =>
                  window.dispatchEvent(new Event("openEnglishPopup"))
                }
              >
                Partner with us
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="parent py-4 ">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8 ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/cbd2.jpg" alt="CBD" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-center">
            <div className="flex flex-col justify-center items-start gap-2">
              <h2 className="text-2xl font-bold">
                {" "}
                Agriculture and agribusiness centres
              </h2>

              <ul>
                <li>
                  Dealerships of machinery, vehicles, equipment and produce
                  required for agriculture and agribusiness.
                </li>
                <li> Farmers Production Institute.</li>
                <li> Contract Farming Centre.</li>
                <li> Center for Animal Husbandry and Dairying.</li>
              </ul>

              <button
                type="button"
                className="btn"
                onClick={() =>
                  window.dispatchEvent(new Event("openEnglishPopup"))
                }
              >
                Partner with us
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/cbd3.png" alt="CBD" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold"> Government Infrastructure </h2>

            <ul>
              <li> Government Buildings</li>
              <li> Government Schemes Enablement Center </li>
              <li> Maha E Seva Kendra </li>
              <li>MSEB Office</li>
            </ul>

            <button
              type="button"
              className="btn"
              onClick={() =>
                window.dispatchEvent(new Event("openEnglishPopup"))
              }
            >
              Partner with us
            </button>
          </div>
        </div>
      </div>

      <div className="parent py-4">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8 ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/cbd4.jpg" alt="CBD" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <div className="flex flex-col justify-center items-start gap-2">
              <h2 className="text-2xl font-bold"> Other Amenities </h2>

              <ul>
                <li> Ceremony Hall </li>
                <li> Supermarketss </li>
                <li> Hotels, lodgings </li>
                <li> Amusement parks </li>
              </ul>

              <button
                type="button"
                className="btn"
                onClick={() =>
                  window.dispatchEvent(new Event("openEnglishPopup"))
                }
              >
                Partner with us
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/cbd5.jpg" alt="CBD" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold">
              {" "}
              Collaborative and Financial Growth Eco-system{" "}
            </h2>

            <ul>
              <li> Chamber of Commerce </li>
              <li>Banks and Financial Institutions </li>
              <li> Exhibition and Convention Center </li>
              <li> CSR Enablement Center </li>
            </ul>

            <button
              type="button"
              className="btn"
              onClick={() =>
                window.dispatchEvent(new Event("openEnglishPopup"))
              }
            >
              Partner with us
            </button>
          </div>
        </div>
      </div>

      <div className="parent py-4">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/cbd6.jpg" alt="CBD" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold"> Vocational Education </h2>

            <ul>
              <li> Culture and Fine Arts Academy </li>
              <li> Theater - School of Drama </li>
              <li> Competitive Entrance Exam Coaching </li>
              <li> Entrepreneurship Incubation Centre </li>
              <li> Employment and Skill Development – Finishing Schools </li>
            </ul>

            <button
              type="button"
              className="btn"
              onClick={() =>
                window.dispatchEvent(new Event("openEnglishPopup"))
              }
            >
              Partner with us
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default centralbuisnessdistrcit;
