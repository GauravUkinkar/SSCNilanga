
"use client";

import React from "react";
import LangaugeToggle from "@/components/LangaugeToggle";
import Image from "next/image";
import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarthi from "@/components/HeaderMarathi";

const centralbuisnessdistrcit = () => {
  return (
    <>
      <HeaderMarthi />

      <LangaugeToggle addr="/centralbuisnessdistrcit-en" />

      <div className="mt-[60px]"></div>

      {/* Page Title */}
      <h1 className="w-full min-w-0 text-3xl sm:text-4xl lg:text-5xl text-center font-bold mt-[120px] mb-[40px] px-4 break-words">
        सेंट्रल बिझनेस डिस्ट्रिक्ट
      </h1>

      {/* Section 1 - Commercial Centers */}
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
              व्यावसायिक केंद्रे
            </h2>

            <ul className="w-fit max-w-full mx-auto lg:mx-0 min-w-0 !left-0 !pl-8 space-y-2">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                अन्न प्रक्रिया आणि पॅकेजिंग युनिट्स
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                शीतगृह
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                खाजगी मार्केट यार्ड व वेअरहाऊसिंग
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                व्यावसायिक वहन आणि वाहतूक
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                एमएसएमई (लघुउद्योग) क्लस्टर
              </li>
            </ul>

            <button
              type="button"
              className="btn mt-2"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
            </button>
          </div>
        </div>
      </div>

      {/* Section 2 - Agriculture and Allied Business */}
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
              शेती आणि शेतीपूरक व्यवसाय केंद्रे
            </h2>

            <ul className="w-fit max-w-full mx-auto lg:mx-0 min-w-0 !left-0 !pl-8 space-y-2">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                शेती आणि शेतीपूरक व्यवसायांसाठी आवश्यक यंत्रे, वाहने,
                उपकरणे आणि उत्पादनाची डिलर्सशिपस्
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                शेतकरी उत्पादन संस्था
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                कंत्राटी शेती केंद्र
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                पशुसंवर्धन व दुग्ध व्यवसाय केंद्र
              </li>
            </ul>

            <button
              type="button"
              className="btn mt-2"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
            </button>
          </div>
        </div>
      </div>

      {/* Section 3 - Government Facilities */}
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
              शासकीय सुविधा
            </h2>

            <ul className="w-fit max-w-full mx-auto lg:mx-0 min-w-0 !left-0 !pl-8 space-y-2">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                शासकीय कार्यालये
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                शासकीय योजना केंद्रे आणि कार्यालये
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                महा ई सेवा केंद्र
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                MSEB कार्यालय
              </li>
            </ul>

            <button
              type="button"
              className="btn mt-2"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
            </button>
          </div>
        </div>
      </div>

      {/* Section 4 - Other Facilities */}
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
              इतर सुविधा
            </h2>

            <ul className="w-fit max-w-full mx-auto lg:mx-0 min-w-0 !left-0 !pl-8 space-y-2">
              <li className="!w-full !text-left">मंगल कार्यालय</li>
              <li className="!w-full !text-left">सुपरमार्केट</li>
              <li className="!w-full !text-left">हॉटेल्स, लॉजिंग</li>
              <li className="!w-full !text-left">मनोरंजन</li>
            </ul>

            <button
              type="button"
              className="btn mt-2"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
            </button>
          </div>
        </div>
      </div>

      {/* Section 5 - Supporting Development Ecosystem */}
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
              सहयोगी विकाससाठी इको-सिस्टम
            </h2>

            <ul className="w-fit max-w-full mx-auto lg:mx-0 min-w-0 !left-0 !pl-8 space-y-2">
              <li className="!w-full !text-left">चेंबर ऑफ कॉमर्स</li>
              <li className="!w-full !text-left">बँका आणि वित्तीय संस्था</li>
              <li className="!w-full !text-left">प्रदर्शन आणि अधिवेशन केंद्र</li>
              <li className="!w-full !text-left">सीएसआर सक्षमीकरणासाठी केंद्र</li>
            </ul>

            <button
              type="button"
              className="btn mt-2"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
            </button>
          </div>
        </div>
      </div>

      {/* Section 6 - Professional Education */}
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
              व्यावसायिक शिक्षण
            </h2>

            <ul className="w-fit max-w-full mx-auto lg:mx-0 min-w-0 !left-0 !pl-8 space-y-2">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                कौशल्य विकास आणि रोजगारक्षम शिक्षण
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                संस्कृती आणि ललित कला अकादमी
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                नाट्यप्रशिक्षण केंद्र व स्कूल ऑफ ड्रामा
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                स्पर्धा प्रवेश परीक्षा मार्गदर्शन केंद्रे
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                उद्योजकता विकास केंद्र
              </li>
            </ul>

            <button
              type="button"
              className="btn mt-2"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
            </button>
          </div>
        </div>
      </div>

      <FooterMarathi />
    </>
  );
};

export default centralbuisnessdistrcit;
