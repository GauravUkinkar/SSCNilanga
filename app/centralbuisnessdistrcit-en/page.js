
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

      {/* Page Title */}
      <h1 className="w-full min-w-0 text-3xl sm:text-4xl lg:text-5xl text-center font-bold mt-[120px] mb-[40px] px-4 break-words">
        Central Buiseness District
      </h1>

      {/* Section 1 - Commercial Activity Hub */}
      <div className="parent py-8 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col items-center text-center lg:flex-row-reverse lg:items-center lg:text-left gap-8">
          <div className="w-full min-w-0 flex justify-center items-center">
            <Image
              src="/cbd1.jpeg"
              alt="CBD"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto object-contain rounded-xl"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center text-center lg:items-start lg:text-left gap-3">
            <h2 className="w-full min-w-0 text-2xl font-bold break-words">
              Commercial Activity Hub
            </h2>

            <ul className="w-fit max-w-full mx-auto lg:mx-0 min-w-0 !left-0 !pl-8 space-y-2">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Food Processing and Packaging units
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Cold Storage units
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Private Market Yard and Warehousing
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Logistics and Transportation
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                MSME Cluster
              </li>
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
      </div>

      {/* Section 2 - Agriculture and Agribusiness Centres */}
      <div className="parent py-8">
        <div className="container !max-w-[1000px] flex flex-col items-center text-center lg:flex-row lg:items-center lg:text-left gap-8">
          <div className="w-full min-w-0 flex justify-center items-center">
            <Image
              src="/cbd2.jpeg"
              alt="CBD"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto object-contain rounded-xl"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center text-center lg:items-start lg:text-left gap-3">
            <h2 className="w-full min-w-0 text-2xl font-bold break-words">
              Agriculture and agribusiness centres
            </h2>

            <ul className="w-fit max-w-full mx-auto lg:mx-0 min-w-0 !left-0 !pl-8 space-y-2">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Dealerships of machinery, vehicles, equipment and produce
                required for agriculture and agribusiness.
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Farmers Production Institute.
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Contract Farming Centre.
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Center for Animal Husbandry and Dairying.
              </li>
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
      </div>

      {/* Section 3 - Government Infrastructure */}
      <div className="parent py-8 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col items-center text-center lg:flex-row-reverse lg:items-center lg:text-left gap-8">
          <div className="w-full min-w-0 flex justify-center items-center">
            <Image
              src="/cbd3.jpeg"
              alt="CBD"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto object-contain rounded-xl"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center text-center lg:items-start lg:text-left gap-3">
            <h2 className="w-full min-w-0 text-2xl font-bold break-words">
              Government Infrastructure
            </h2>

            <ul className="w-fit max-w-full mx-auto lg:mx-0 min-w-0 !left-0 !pl-8 space-y-2">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Government Buildings
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Government Schemes Enablement Center
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Maha E Seva Kendra
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                MSEB Office
              </li>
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
      </div>

      {/* Section 4 - Other Amenities */}
      <div className="parent py-8">
        <div className="container !max-w-[1000px] flex flex-col items-center text-center lg:flex-row lg:items-center lg:text-left gap-8">
          <div className="w-full min-w-0 flex justify-center items-center">
            <Image
              src="/cbd4.jpeg"
              alt="CBD"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto object-contain rounded-xl"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center text-center lg:items-start lg:text-left gap-3">
            <h2 className="w-full min-w-0 text-2xl font-bold break-words">
              Other Amenities
            </h2>

            <ul className="w-fit max-w-full mx-auto lg:mx-0 min-w-0 !left-0 !pl-8 space-y-2">
              <li className="!w-full !text-left">Ceremony Hall</li>
              <li className="!w-full !text-left">Supermarketss</li>
              <li className="!w-full !text-left">Hotels, lodgings</li>
              <li className="!w-full !text-left">Amusement parks</li>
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
      </div>

      {/* Section 5 - Collaborative and Financial Growth Eco-system */}
      <div className="parent py-8 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col items-center text-center lg:flex-row-reverse lg:items-center lg:text-left gap-8">
          <div className="w-full min-w-0 flex justify-center items-center">
            <Image
              src="/cbd5.jpeg"
              alt="CBD"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto object-contain rounded-xl"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center text-center lg:items-start lg:text-left gap-3">
            <h2 className="w-full min-w-0 text-2xl font-bold break-words">
              Collaborative and Financial Growth Eco-system
            </h2>

            <ul className="w-fit max-w-full mx-auto lg:mx-0 min-w-0 !left-0 !pl-8 space-y-2">
              <li className="!w-full !text-left">Chamber of Commerce</li>
              <li className="!w-full !text-left">
                Banks and Financial Institutions
              </li>
              <li className="!w-full !text-left">
                Exhibition and Convention Center
              </li>
              <li className="!w-full !text-left">
                CSR Enablement Center
              </li>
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
      </div>

      {/* Section 6 - Vocational Education */}
      <div className="parent py-8">
        <div className="container !max-w-[1000px] flex flex-col items-center text-center lg:flex-row lg:items-center lg:text-left gap-8">
          <div className="w-full min-w-0 flex justify-center items-center">
            <Image
              src="/cbd6.jpeg"
              alt="CBD"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto object-contain rounded-xl"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center text-center lg:items-start lg:text-left gap-3">
            <h2 className="w-full min-w-0 text-2xl font-bold break-words">
              Vocational Education
            </h2>

            <ul className="w-fit max-w-full mx-auto lg:mx-0 min-w-0 !left-0 !pl-8 space-y-2">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Culture and Fine Arts Academy
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Theater - School of Drama
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Competitive Entrance Exam Coaching
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Entrepreneurship Incubation Centre
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Employment and Skill Development – Finishing Schools
              </li>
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
      </div>

      <Footer />
    </>
  );
};

export default centralbuisnessdistrcit;
