"use client";

import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarthi from "@/components/HeaderMarathi";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
const Faq = () => {
  const [activeFaq, setActiveFaq] = useState(0);
  return (
    <>
      <HeaderMarthi />
<section className="w-full h-[550px] overflow-hidden">
  <Image
    src="/faq-banner.png"
    alt="FAQ Banner"
    width={2048}
    height={700}
    priority
    sizes="100vw"
    className="h-full w-full object-cover object-center"
  />
</section>
      {/* FAQ CATEGORY SECTION */}
      <section className="bg-[#fcfaf7] px-5 py-7 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { id: "general", title: "सामान्य माहिती", icon: "ⓘ" },
            { id: "projects", title: "प्रकल्प व विकास", icon: "▦" },
            { id: "facilities", title: "सुविधा व पायाभूत सेवा", icon: "♧" },
            { id: "investment", title: "गुंतवणूक व चौकशी", icon: "▤" },
          ].map((item) => (
            <button
              key={item.id}
              className="flex min-h-[68px] items-center justify-center gap-3 rounded-xl border border-[#eee2d6] bg-white px-3 py-3 text-sm font-bold text-[#392522] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#e99b50] hover:bg-[#fff8ef] sm:text-base"
            >
              <span className="text-3xl font-normal text-[#d77c30]">
                {item.icon}
              </span>
              {item.title}
            </button>
          ))}
        </div>
      </section>

      {/* FAQ QUESTIONS SECTION */}
      <section className="bg-[#fcfaf7] px-5 py-8 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1300px] grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* LEFT FAQ */}
          <div>
            <h2 className="mb-5 flex items-center gap-2 text-xl font-extrabold text-[#57231f] sm:text-2xl">
              <span className="h-6 w-1.5 rounded-full bg-[#e98a32]"></span>
              तुमच्या मनातील प्रश्न
            </h2>

            <div className="space-y-2">
              {[
                {
                  question:
                    "श्री स्वामी समर्थ स्मार्ट सिटी, निलंगा प्रकल्प कुठे आहे?",
                  answer:
                    "प्रकल्पाचे अचूक स्थान, उपलब्ध सुविधा आणि सद्यस्थिती याबाबत अधिकृत माहितीसाठी आमच्या टीमशी संपर्क साधा.",
                },
                {
                  question: "प्रकल्पामध्ये कोणत्या सुविधा उपलब्ध आहेत?",
                  answer:
                    "प्रकल्पामध्ये उपलब्ध असलेल्या सुविधा, पायाभूत सेवा आणि इतर सोयींबद्दल अधिक माहिती आमच्या कार्यालयातून मिळवू शकता.",
                },
                {
                  question:
                    "निवासी आणि व्यावसायिक जागांबद्दल माहिती कुठे मिळेल?",
                  answer:
                    "निवासी आणि व्यावसायिक जागांची उपलब्धता आणि तपशील जाणून घेण्यासाठी आमच्या टीमशी संपर्क साधा.",
                },
                {
                  question: "प्रकल्पाच्या विकासाबाबत अपडेट्स कसे मिळतील?",
                  answer:
                    "प्रकल्पाच्या विकासासंबंधी नवीन अपडेट्स आणि महत्त्वाच्या घोषणा वेबसाइटवर उपलब्ध होतील.",
                },
                {
                  question: "अधिक माहितीसाठी कोणाशी संपर्क साधावा?",
                  answer:
                    "अधिक माहितीसाठी आमच्या अधिकृत संपर्क क्रमांकावर कॉल करा.",
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-xl border border-[#e5ded8] bg-white shadow-sm"
                >
                  <button
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? null : index)
                    }
                    className={`flex w-full items-center justify-between gap-3 px-5 py-3 text-left transition ${
                      activeFaq === index
                        ? "bg-[#fff0df]"
                        : "bg-white hover:bg-[#fffaf4]"
                    }`}
                  >
                    <span className="text-sm font-bold leading-6 text-[#39211e] sm:text-base">
                      {faq.question}
                    </span>

                    <svg
                      className={`h-5 w-5 shrink-0 text-[#bd2028] transition-transform duration-300 ${
                        activeFaq === index ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m6 9 6 6 6-6"
                      />
                    </svg>
                  </button>

                  {activeFaq === index && (
                    <div className="border-t border-[#f1e8df] px-5 py-4">
                      <p className="text-sm leading-7 text-[#51433d] sm:text-[15px]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT CONTACT CARD */}
          <div className="relative flex min-h-[290px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#eddfcf] bg-gradient-to-b from-[#fff5e8] to-[#fffaf5] px-5 py-7 text-center shadow-sm">
            {/* Background decoration */}
            <div className="absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-[#e7e9c8]/50 to-transparent"></div>

            <div className="relative z-10">
              {/* Support Icon */}
              <div className="mb-3 flex justify-center text-[#d8792d]">
                <svg
                  width="55"
                  height="55"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 13v-2a8 8 0 0 1 16 0v2" />
                  <path d="M4 13H3a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2v-6H4Z" />
                  <path d="M20 13h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2v-6h1Z" />
                  <circle cx="12" cy="10" r="4" />
                  <path d="M8 19c1-2 2.2-3 4-3s3 1 4 3" />
                </svg>
              </div>

              <h3 className="text-2xl font-extrabold text-[#56221f]">
                अजून काही प्रश्न आहेत?
              </h3>

              <p className="mt-2 text-sm text-[#584a42]">
                आमची टीम मदतीसाठी उपलब्ध आहे.
              </p>

              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("openMarathiPopup"))
                }
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e77a28] to-[#c92125] px-8 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                संपर्क साधा
                <span className="text-lg">›</span>
                
              </button>

              <a
                href="tel:7050705078"
                className="mt-3 flex items-center justify-center gap-2 rounded-full border border-[#efdfc9] bg-white px-5 py-3 font-bold text-[#642c22]"
              >
                <span className="text-xl text-[#e88a29]">☎</span>
                7050705078
              </a>
            </div>
          </div>
        </div>
      </section>

      <FooterMarathi />
    </>
  );
};

export default Faq;
