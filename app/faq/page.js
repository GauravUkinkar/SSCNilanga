
"use client";

import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarthi from "@/components/HeaderMarathi";
import Image from "next/image";
import React, { useState } from "react";

const Faq = () => {
  const [activeFaq, setActiveFaq] = useState(0);
  const [activeCategory, setActiveCategory] = useState("general");

  // FAQ Categories
  const categories = [
    { id: "general", title: "सामान्य माहिती", icon: "ⓘ" },
    { id: "projects", title: "प्रकल्प व विकास", icon: "▦" },
    { id: "facilities", title: "सुविधा व पायाभूत सेवा", icon: "♧" },
    { id: "investment", title: "गुंतवणूक व चौकशी", icon: "▤" },
  ];

  // Category-wise Questions and Answers
  const faqData = {
    general: [
      {
        question: "श्री स्वामी समर्थ स्मार्ट सिटी, निलंगा प्रकल्प कुठे आहे?",
        answer:
          "श्री स्वामी समर्थ स्मार्ट सिटी हा प्रकल्प निलंगा येथे विकसित करण्यात येत आहे. प्रकल्पाचे अचूक स्थान जाणून घेण्यासाठी आमच्या टीमशी संपर्क साधा.",
      },
      {
        question: "श्री स्वामी समर्थ स्मार्ट सिटी प्रकल्प काय आहे?",
        answer:
          "हा एक नियोजित स्मार्ट सिटी विकास प्रकल्प असून आधुनिक जीवनशैलीसाठी आवश्यक सुविधा आणि पायाभूत सुविधा उपलब्ध करून देण्याचा यामागील उद्देश आहे.",
      },
      {
        question: "या प्रकल्पाची अधिकृत माहिती कुठे मिळेल?",
        answer:
          "प्रकल्पासंबंधी अधिकृत माहिती, नवीन अपडेट्स आणि महत्त्वाच्या घोषणा आमच्या वेबसाइटवर उपलब्ध होतील.",
      },
      {
        question: "प्रकल्पाची सद्यस्थिती कशी जाणून घेता येईल?",
        answer:
          "प्रकल्पाच्या सद्यस्थितीबद्दल आणि विकासाच्या टप्प्यांबद्दल अधिक माहितीसाठी आमच्या अधिकृत टीमशी संपर्क साधा.",
      },
      {
        question: "अधिक माहितीसाठी कोणाशी संपर्क साधावा?",
        answer:
          "अधिक माहितीसाठी आमच्या अधिकृत संपर्क क्रमांकावर 7050705078 येथे संपर्क साधू शकता.",
      },
    ],

    projects: [
      {
        question: "प्रकल्पामध्ये कोणत्या प्रकारचा विकास करण्यात येणार आहे?",
        answer:
          "प्रकल्पामध्ये नियोजित निवासी व व्यावसायिक क्षेत्रे तसेच आधुनिक पायाभूत सुविधांच्या विकासावर भर देण्यात येणार आहे.",
      },
      {
        question: "प्रकल्पाच्या विकासाचे काम कोणत्या टप्प्यात आहे?",
        answer:
          "प्रकल्पाच्या विकासाच्या सद्यस्थितीबद्दल आणि विविध टप्प्यांबद्दल अधिकृत माहितीसाठी आमच्या टीमशी संपर्क साधा.",
      },
      {
        question: "प्रकल्पाच्या विकासाबाबत अपडेट्स कसे मिळतील?",
        answer:
          "प्रकल्पाच्या विकासासंबंधी नवीन अपडेट्स आणि महत्त्वाच्या घोषणा आमच्या अधिकृत वेबसाइटवर उपलब्ध होतील.",
      },
      {
        question: "प्रकल्पामध्ये निवासी जागा उपलब्ध आहेत का?",
        answer:
          "निवासी जागांची उपलब्धता, आकार आणि इतर तपशील जाणून घेण्यासाठी आमच्या टीमशी संपर्क साधा.",
      },
      {
        question: "व्यावसायिक जागांबद्दल माहिती कुठे मिळेल?",
        answer:
          "व्यावसायिक जागांची उपलब्धता आणि संबंधित माहितीसाठी आमच्या अधिकृत प्रतिनिधींशी संपर्क साधा.",
      },
    ],

    facilities: [
      {
        question: "प्रकल्पामध्ये कोणत्या सुविधा उपलब्ध आहेत?",
        answer:
          "प्रकल्पामध्ये उपलब्ध असलेल्या सुविधा, पायाभूत सेवा आणि इतर सोयींबद्दल अधिकृत माहिती आमच्या टीमकडून मिळवू शकता.",
      },
      {
        question: "प्रकल्पामध्ये रस्त्यांची सुविधा उपलब्ध आहे का?",
        answer:
          "रस्ते आणि अंतर्गत वाहतूक सुविधांबाबत अधिक माहितीसाठी आमच्या प्रकल्प प्रतिनिधींशी संपर्क साधा.",
      },
      {
        question: "पाणी आणि वीजपुरवठ्याची सुविधा असेल का?",
        answer:
          "पाणीपुरवठा आणि वीजपुरवठ्यासंबंधी नियोजन व उपलब्धतेची माहिती आमच्या अधिकृत टीमकडून मिळवू शकता.",
      },
      {
        question: "प्रकल्पामध्ये उद्याने आणि मोकळ्या जागा असतील का?",
        answer:
          "प्रकल्पातील हिरवळीच्या जागा, उद्याने आणि इतर सुविधांबद्दल अधिक माहितीसाठी आमच्याशी संपर्क साधा.",
      },
      {
        question: "इतर पायाभूत सुविधांबद्दल माहिती कुठे मिळेल?",
        answer:
          "प्रकल्पातील सर्व पायाभूत सुविधा आणि उपलब्ध सोयींबद्दल माहिती मिळवण्यासाठी आमच्या टीमशी संपर्क साधा.",
      },
    ],

    investment: [
      {
        question: "प्रकल्पामध्ये गुंतवणूक कशी करता येईल?",
        answer:
          "गुंतवणुकीच्या संधी, उपलब्ध पर्याय आणि संबंधित प्रक्रियेबद्दल अधिक माहितीसाठी आमच्या अधिकृत प्रतिनिधींशी संपर्क साधा.",
      },
      {
        question: "निवासी जागांची किंमत किती आहे?",
        answer:
          "निवासी जागांची किंमत आणि उपलब्ध पर्यायांबद्दल सविस्तर माहिती मिळवण्यासाठी आमच्या टीमशी संपर्क साधा.",
      },
      {
        question: "व्यावसायिक जागांची किंमत कशी जाणून घेता येईल?",
        answer:
          "व्यावसायिक जागांच्या किमती आणि उपलब्धतेबद्दल अधिकृत माहितीसाठी आमच्या कार्यालयाशी संपर्क साधा.",
      },
      {
        question: "बुकिंग प्रक्रिया कशी आहे?",
        answer:
          "बुकिंग प्रक्रिया, आवश्यक कागदपत्रे आणि इतर अटींबद्दल माहिती मिळवण्यासाठी आमच्या प्रतिनिधींशी संपर्क साधा.",
      },
      {
        question: "गुंतवणुकीसंबंधी चौकशी कुठे करावी?",
        answer:
          "गुंतवणुकीसंबंधी कोणत्याही चौकशीसाठी 7050705078 या अधिकृत संपर्क क्रमांकावर संपर्क साधा.",
      },
    ],
  };

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setActiveFaq(0);
  };

  const currentFaqs = faqData[activeCategory];

  return (
    <>
      <HeaderMarthi />

      {/* FAQ BANNER */}
      <section className="w-full h-[550px] overflow-hidden">
        <Image
          src="/faq-banner.png"
          alt="वारंवार विचारले जाणारे प्रश्न"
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

          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleCategoryChange(item.id)}
              className={`flex min-h-[68px] items-center justify-center gap-3 rounded-xl border px-3 py-3 text-sm font-bold shadow-sm transition-all duration-300 hover:-translate-y-1 sm:text-base ${
                activeCategory === item.id
                  ? "border-[#e99b50] bg-[#fff0df] text-[#8c2922] shadow-md"
                  : "border-[#eee2d6] bg-white text-[#392522] hover:border-[#e99b50] hover:bg-[#fff8ef]"
              }`}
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
              {currentFaqs.map((faq, index) => (
                <div
                  key={`${activeCategory}-${index}`}
                  className="overflow-hidden rounded-xl border border-[#e5ded8] bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? null : index)
                    }
                    aria-expanded={activeFaq === index}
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

            <div className="absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-[#e7e9c8]/50 to-transparent"></div>

            <div className="relative z-10">

              {/* SUPPORT ICON */}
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
                <span>›</span>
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
