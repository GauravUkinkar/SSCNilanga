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
      <h1 className="text-5xl text-center font-bold mt-[120px] mb-[40px]">
        सेंट्रल बिझनेस डिस्ट्रिक्ट
      </h1>

      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse  ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/cbd1.jpg" alt="CBD" width={500} height={400} />
          </div>
          <div className="w-full flex flex-col justify-center items-center">
            <div className="flex flex-col justify-center items-start gap-2">
              <h2 className="text-2xl font-bold"> व्यावसायिक केंद्रे </h2>

              <ul>
                <li> अन्न प्रक्रिया आणि पॅकेजिंग युनिट्स </li>
                <li> शीतगृह </li>
                <li> खाजगी मार्केट यार्ड व वेअरहाऊसिंग </li>
                <li> व्यावसायिक वहन आणि वाहतूक </li>
                <li> एमएसएमई (लघुउद्योग) क्लस्टर</li>
              </ul>

              <button
                type="button"
                className="btn"
                onClick={() =>
                  window.dispatchEvent(new Event("openMarathiPopup"))
                }
              >
                आमचे सहकारी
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
                शेती आणि शेतीपूरक व्यवसाय केंद्रे
              </h2>

              <ul>
                <li>
                  शेती आणि शेतीपूरक व्यवसायांसाठी आवश्यक यंत्रे, वाहने, उपकरणे
                  आणि उत्पादनाची डिलर्सशिपस्
                </li>
                <li> शेतकरी उत्पादन संस्था</li>
                <li> कंत्राटी शेती केंद्र</li>
                <li> पशुसंवर्धन व दुग्ध व्यवसाय केंद्र</li>
              </ul>

              <button
                type="button"
                className="btn"
                onClick={() =>
                  window.dispatchEvent(new Event("openMarathiPopup"))
                }
              >
                आमचे सहकारी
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
            <h2 className="text-2xl font-bold"> शासकीय सुविधा </h2>

            <ul>
              <li> शासकीय कार्यालये</li>
              <li> शासकीय योजना केंद्रे आणि कार्यालये</li>
              <li> महा ई सेवा केंद्र</li>
              <li>MSEB कार्यालय</li>
            </ul>

            <button
              type="button"
              className="btn"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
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
              <h2 className="text-2xl font-bold"> इतर सुविधा </h2>

              <ul>
                <li> मंगल कार्यालय</li>
                <li> सुपरमार्केट </li>
                <li> हॉटेल्स, लॉजिंग</li>
                <li> मनोरंजन</li>
              </ul>

              <button
                type="button"
                className="btn"
                onClick={() =>
                  window.dispatchEvent(new Event("openMarathiPopup"))
                }
              >
                आमचे सहकारी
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
            <h2 className="text-2xl font-bold">सहयोगी विकाससाठी इको-सिस्टम</h2>

            <ul>
              <li> चेंबर ऑफ कॉमर्स</li>
              <li>बँका आणि वित्तीय संस्था</li>
              <li> प्रदर्शन आणि अधिवेशन केंद्र</li>
              <li> सीएसआर सक्षमीकरणासाठी केंद्र</li>
            </ul>

            <button
              type="button"
              className="btn"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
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
            <h2 className="text-2xl font-bold"> व्यावसायिक शिक्षण </h2>

            <ul>
              <li> कौशल्य विकास आणि रोजगारक्षम शिक्षण</li>
              <li> संस्कृती आणि ललित कला अकादमी</li>
              <li> नाट्यप्रशिक्षण केंद्र व स्कूल ऑफ ड्रामा</li>
              <li> स्पर्धा प्रवेश परीक्षा मार्गदर्शन केंद्रे</li>
              <li> उद्योजकता विकास केंद्र</li>
            </ul>

            <button
              type="button"
              className="btn"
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
