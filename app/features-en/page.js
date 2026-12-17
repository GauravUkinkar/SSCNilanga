
"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HomeMarquee from "@/components/HomeMarquee";
import HomeSlider2 from "@/components/HomeSlider2";
import Image from "next/image";
import React from "react";

const Features = () => {
  return (
    <>
      <Header />

      <div className="mt-[90px]"></div>

      <HomeMarquee />

      <HomeSlider2 />

      {/* Feature 1 */}
      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse gap-6">
          <div className="w-full min-w-0 flex flex-col justify-center items-center">
            <Image
              src="/feature1.jpg"
              alt="Spacious and secure"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center gap-2">
            <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
              Spacious and secure
            </h2>

            <ul className="w-full min-w-0 !left-0 !pl-8">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                First Smart City of Rural India
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Grand 50-acre project with all-inclusive facilities
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                High-quality, spacious cement concrete roads with trees
                on both sides
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Secure and controlled single-gate entrance with CCTV
                surveillance
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Central control room
              </li>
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

      {/* Feature 2 */}
      <div className="parent py-4">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8">
          <div className="w-full min-w-0 flex flex-col justify-center items-center">
            <Image
              src="/feature2.jpg"
              alt="Beautiful and well-planned amenities"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center">
            <div className="w-full min-w-0 flex flex-col justify-center items-center gap-2">
              <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
                Beautiful and well-planned amenities
              </h2>

              <ul className="w-full min-w-0 !left-0 !pl-8">
                <li className="!w-full !text-left [overflow-wrap:anywhere]">
                  Beautifully landscaped gardens and open spaces
                </li>
                <li className="!w-full !text-left [overflow-wrap:anywhere]">
                  Well-equipped clubhouse for society events and functions
                </li>
                <li className="!w-full !text-left [overflow-wrap:anywhere]">
                  Quality playground and play area for children
                </li>
                <li className="!w-full !text-left [overflow-wrap:anywhere]">
                  Special facilities for senior citizens
                </li>
                <li className="!w-full !text-left [overflow-wrap:anywhere]">
                  Healthy environment with natural ventilation
                </li>
                <li className="!w-full !text-left [overflow-wrap:anywhere]">
                  Spacious and scenic walking track
                </li>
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

      {/* Feature 3 */}
      <div className="parent py-6 bg-[var(--accentLight)]">
        <div className="mx-auto w-full max-w-[1000px] px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

          {/* Content - Left side */}
          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center gap-3 order-2 lg:order-1">
            <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
              Modern and comfortable amenities for residents
            </h2>

            <ul className="w-full min-w-0 !left-0 !pl-8 space-y-3">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Regular and uninterrupted electricity, sewage disposal,
                water and LPG supply through underground systems
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                High-speed Wi-Fi and broadband facilities
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Rainwater harvesting
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Equipped with disaster management and earthquake-resistant
                systems
              </li>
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

          {/* Image - Right side */}
          <div className="w-full min-w-0 order-1 lg:order-2">
            <Image
              src="/feature3.jpg"
              alt="Modern amenities"
              width={500}
              height={400}
              className="block w-full h-auto rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>

      {/* Feature 4 */}
      <div className="parent py-4">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8">
          <div className="w-full min-w-0 flex flex-col justify-center items-center">
            <Image
              src="/feature4.jpg"
              alt="Outdoor Recreation Grounds"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center gap-2">
            <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
              Outdoor Recreation Grounds
            </h2>

            <ul className="w-full min-w-0 !left-0 !pl-8">
              <li className="!w-full !text-left">Football</li>
              <li className="!w-full !text-left">Kabaddi</li>
              <li className="!w-full !text-left">Lawn Tennis</li>
              <li className="!w-full !text-left">Basketball</li>
              <li className="!w-full !text-left">Gymnastics</li>
              <li className="!w-full !text-left">Skating</li>
              <li className="!w-full !text-left">Volleyball</li>
              <li className="!w-full !text-left">Cricket</li>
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

      {/* Feature 5 */}
      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse gap-8">
          <div className="w-full min-w-0 flex flex-col justify-center items-center">
            <Image
              src="/feature5.jpg"
              alt="Indoor Recreation"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center gap-2">
            <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
              Indoor Recreation Grounds
            </h2>

            <ul className="w-full min-w-0 !left-0 !pl-8">
              <li className="!w-full !text-left">Gymnasium</li>
              <li className="!w-full !text-left">Table Tennis</li>
              <li className="!w-full !text-left">Badminton Courts</li>
              <li className="!w-full !text-left">Carrom</li>
              <li className="!w-full !text-left">Chess</li>
              <li className="!w-full !text-left">Snooker</li>
              <li className="!w-full !text-left">Yoga</li>
              <li className="!w-full !text-left">Swimming Pool</li>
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

      {/* Feature 6 */}
      <div className="parent py-4">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8">
          <div className="w-full min-w-0 flex flex-col justify-center items-center">
            <Image
              src="/feature6.jpg"
              alt="Securing Your Bright Future"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center gap-2">
            <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
              Securing Your Bright Future
            </h2>

            <ul className="w-full min-w-0 !left-0 !pl-8">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                National-level CBSE school in Nilanga for quality education
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Advanced and fully equipped multi-specialty hospital
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Electric transportation and charging station
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                First planned and integrated business centre in Nilanga
              </li>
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

      {/* Feature 7 */}
      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse gap-8">
          <div className="w-full min-w-0 flex flex-col justify-center items-center">
            <Image
              src="/feature7.jpg"
              alt="City on the Rise, Economy Thriving"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center gap-2">
            <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
              City on the Rise, Economy Thriving!
            </h2>

            <ul className="w-full min-w-0 !left-0 !pl-8">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                The perfect time to seize new economic opportunities
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                An area expected to experience rapid development
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                Business district located alongside the national highway
              </li>
              <li className="!w-full !text-left">Helipad</li>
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

export default Features;
