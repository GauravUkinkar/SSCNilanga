
"use client";

import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarthi from "@/components/HeaderMarathi";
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

  // Category-wise FAQs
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

      {/* FAQ PAGE TITLE */}
      <section className="mt-[120px] grid min-h-[220px] w-full place-items-center bg-[#F8F8F8] px-4 py-12">
        <div className="flex flex-col items-center">
          <div className="mb-5 h-1.5 w-16 rounded-full bg-[#BC060C]"></div>

          <h1 className="m-0 text-center text-3xl font-bold tracking-wide text-[#142342] sm:text-4xl lg:text-5xl">
            प्रश्नोत्तरे
          </h1>

          <p className="mt-4 text-center text-sm text-[#979694] sm:text-base">
            आपल्या मनातील प्रश्नांची उत्तरे येथे मिळवा.
          </p>
        </div>
      </section>

      {/* FAQ CATEGORY SECTION */}
      <section className="bg-white px-5 py-10 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleCategoryChange(item.id)}
              className={`group flex min-h-[85px] items-center justify-center gap-3 rounded-xl border px-3 py-4 text-sm font-bold transition-all duration-300 hover:-translate-y-1 sm:text-base ${
                activeCategory === item.id
                  ? "border-[#BC060C] bg-[#BC060C] text-white shadow-lg shadow-red-900/15"
                  : "border-[#142342]/10 bg-white text-[#142342] shadow-sm hover:border-[#BC060C] hover:bg-[#FCEEEF]"
              }`}
            >
              <span
                className={`text-3xl transition-colors ${
                  activeCategory === item.id
                    ? "text-white"
                    : "text-[#BC060C]"
                }`}
              >
                {item.icon}
              </span>

              {item.title}
            </button>
          ))}
        </div>
      </section>

      {/* FAQ QUESTIONS SECTION */}
      <section className="bg-[#F8F8F8] px-5 py-12 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1300px] grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">

          {/* LEFT FAQ */}
          <div>
            <h2 className="mb-7 flex items-center gap-3 text-xl font-extrabold text-[#142342] sm:text-2xl">
              <span className="h-7 w-1.5 rounded-full bg-[#BC060C]"></span>
              तुमच्या मनातील प्रश्न
            </h2>

            <div className="space-y-3">
              {currentFaqs.map((faq, index) => (
                <div
                  key={`${activeCategory}-${index}`}
                  className="overflow-hidden rounded-xl border border-[#142342]/10 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? null : index)
                    }
                    aria-expanded={activeFaq === index}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-all duration-300 ${
                      activeFaq === index
                        ? "bg-[#FCEEEF]"
                        : "bg-white hover:bg-[#FCEEEF]/50"
                    }`}
                  >
                    <span className="text-sm font-bold leading-7 text-[#142342] sm:text-base">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        activeFaq === index
                          ? "rotate-180 bg-[#BC060C] text-white"
                          : "bg-[#FCEEEF] text-[#BC060C]"
                      }`}
                    >
                      <svg
                        className="h-4 w-4"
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
                    </span>
                  </button>

                  {activeFaq === index && (
                    <div className="border-t border-[#BC060C]/10 bg-white px-5 py-5">
                      <p className="text-sm leading-8 text-[#979694] sm:text-[15px]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT CONTACT CARD */}
          <div className="relative flex min-h-[330px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#142342]/10 bg-white px-6 py-8 text-center shadow-md">

            {/* Decorative Background */}
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#FCEEEF]"></div>
            <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-[#142342]/5"></div>

            <div className="relative z-10">

              {/* SUPPORT ICON */}
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#FCEEEF] text-[#BC060C]">
                <svg
                  width="48"
                  height="48"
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

              <h3 className="text-2xl font-extrabold text-[#142342]">
                अजून काही प्रश्न आहेत?
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#979694]">
                आमची टीम मदतीसाठी उपलब्ध आहे.
              </p>

              {/* CONTACT POPUP BUTTON */}
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("openMarathiPopup"))
                }
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#BC060C] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#142342] hover:shadow-xl"
              >
                संपर्क साधा
                <span className="text-lg">›</span>
                
              </button>

              {/* PHONE NUMBER */}
              <a
                href="tel:7050705078"
                className="mt-4 flex items-center justify-center gap-3 rounded-full border border-[#142342]/10 bg-[#F8F8F8] px-5 py-3 font-bold text-[#142342] transition hover:border-[#BC060C] hover:text-[#BC060C]"
              >
                <span className="text-xl text-[#BC060C]">☎</span>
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
