"use client";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HomeMarquee from "@/components/HomeMarquee";
import HomeSlider from "@/components/HomeSlider";
import HomeSlider2 from "@/components/HomeSlider2";
import LangaugeToggle from "@/components/LangaugeToggle";
import Image from "next/image";
import React from "react";

const Features = () => {
  return (
    <>
      <Header />
      {/* <LangaugeToggle addr="/features" />
      <div className="mt-[60px]"></div> */}
      <div className="mt-[90px]"></div>
      <HomeMarquee />

      <HomeSlider2 />

      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/feature1.png" alt="About" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold"> Spacious and secure </h2>

            <ul>
              <li> First Smart City of Rural India </li>
              <li> Grand 50-acres project with All-Inclusive Facilities </li>
              <li> High-quality cemented roads furnished with greenery </li>
              <li>
                {" "}
                Gated community with monitored areas and CCTV surveillance{" "}
              </li>
              <li> Central command center </li>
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

      <div className="parent py-4 ">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8 ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/feature2.jpg" alt="About" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-center">
            <div className="flex flex-col justify-center items-start gap-2 ">
              <h2 className="text-2xl font-bold">
                {" "}
                Beautiful and well-planned amenities{" "}
              </h2>

              <ul>
                <li> Beautifully landscaped gardens and open spaces </li>
                <li> Decorated clubhouse for society events </li>
                <li> High-quality ground and play area for children </li>
                <li> Special provisions for senior citizens </li>
                <li> Healthy, well-ventilated environment </li>
                <li> Eco-friendly walking track </li>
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
            <Image src="/feature3.jpg" alt="About" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold">
              {" "}
              Modern and extensive amenities for residents.{" "}
            </h2>

            <ul>
              <li> Modern and extensive amenities for residents. </li>
              <li> High-speed Wi-Fi and broadband </li>
              <li> Rainwater harvesting </li>
              <li> Disaster management and earthquake prevention measures </li>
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

      <div className="parent py-4 ]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8 ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/feature4.jpg" alt="About" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold"> Outdoor Recreation Grounds</h2>

            <ul>
              <li> Football </li>
              <li> Kabaddi</li>
              <li> Lawn Tennis</li>
              <li> Basketball </li>
              <li> Gymnastics </li>
              <li> Skating </li>
              <li> Volleyball </li>
              <li> Cricket </li>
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

      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/feature5.jpg" alt="About" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold"> Indoor Recreation</h2>

            <ul>
              <li> Gymnasium </li>
              <li> Table tennis </li>
              <li> Badminton courts</li>
              <li> Carrom board</li>
              <li> Chess </li>
              <li> Snooker/Billiards</li>
              <li> Yoga </li>
              <li> Swimming Pool</li>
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

      <div className="parent py-4 ">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8 ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/feature6.jpg" alt="About" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold"> Securing Your Bright Future</h2>

            <ul>
              <li>
                National-level CBSE school for quality education in Nilanga
              </li>
              <li> Advanced and Fully Equipped Multi-Specialty Healthcare </li>
              <li> E-Transportation & Charging Station </li>
              <li> First planned and integrated business centre in Nilanga</li>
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

      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/feature7.jpg" alt="About" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold">
              {" "}
              City on the Rise, Economy Thriving!
            </h2>

            <ul>
              <li>
                {" "}
                Now is the prime time to seize new economic opportunities
              </li>
              <li> Anticipating significant development in the area</li>
              <li>
                {" "}
                Business district conveniently located near the national highway
              </li>
              <li> Helipad </li>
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
