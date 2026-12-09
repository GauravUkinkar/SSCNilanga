
"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Image from "next/image";
import React, { useState } from "react";

const FaqEnglish = () => {
  const [activeFaq, setActiveFaq] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("general");

  // FAQ Categories
  const categories = [
    { id: "general", title: "General Information", icon: "ⓘ" },
    { id: "projects", title: "Projects & Development", icon: "▦" },
    { id: "facilities", title: "Facilities & Infrastructure", icon: "♧" },
    { id: "investment", title: "Investment & Enquiries", icon: "▤" },
  ];

  // Category-wise FAQ Data
  const faqData = {
    general: [
      {
        question: "Where is Shri Swami Samarth Smart City, Nilanga located?",
        answer:
          "For accurate project location, available facilities and current development status, please contact our team for official information.",
      },
      {
        question: "What is the vision of Shri Swami Samarth Smart City?",
        answer:
          "The project aims to support planned urban development and provide modern infrastructure and facilities.",
      },
      {
        question: "Where can I get official project information?",
        answer:
          "Official project information is available through our website and authorized project representatives.",
      },
      {
        question: "How can I contact the project team?",
        answer:
          "You can contact our team through the enquiry form available on our website.",
      },
      {
        question: "How can I get the latest project updates?",
        answer:
          "You can check our website for the latest announcements and project updates.",
      },
    ],

    projects: [
      {
        question: "What type of development is planned in the project?",
        answer:
          "For detailed information about the planned development activities, please contact our project team.",
      },
      {
        question: "What is the current development status of the project?",
        answer:
          "For the latest information about project progress, please contact our authorized representatives.",
      },
      {
        question: "Where can I view the project layout?",
        answer:
          "Please contact our team to get information about the project layout and planning.",
      },
      {
        question: "How can I get development updates?",
        answer:
          "Project development updates and announcements will be shared through our official website.",
      },
      {
        question: "What future developments are planned?",
        answer:
          "For information about future development plans, please contact our project team.",
      },
    ],

    facilities: [
      {
        question: "What facilities are available in the project?",
        answer:
          "Please contact our team for detailed information about the available facilities and amenities.",
      },
      {
        question: "Are road facilities available in the project?",
        answer:
          "For information about roads and internal infrastructure, please contact our team.",
      },
      {
        question: "Is water and electricity supply available?",
        answer:
          "For details about water and electricity infrastructure, please contact our authorized representatives.",
      },
      {
        question: "What other infrastructure facilities are available?",
        answer:
          "Our project team can provide detailed information about the available infrastructure facilities.",
      },
      {
        question: "Where can I get information about project amenities?",
        answer:
          "You can contact our office to learn more about the available project amenities.",
      },
    ],

    investment: [
      {
        question: "How can I invest in Shri Swami Samarth Smart City?",
        answer:
          "For investment-related information and procedures, please contact our authorized project team.",
      },
      {
        question: "Are residential spaces available in the project?",
        answer:
          "For information about residential space availability, please submit an enquiry to our team.",
      },
      {
        question: "Where can I get details about commercial spaces?",
        answer:
          "Please contact our team for information about commercial spaces and their availability.",
      },
      {
        question: "What are the property prices and payment options?",
        answer:
          "For updated pricing and payment-related information, please contact our authorized office.",
      },
      {
        question: "What documents are required for investment?",
        answer:
          "Please contact our representatives to get the list of required documents and further details.",
      },
    ],
  };

  // Get questions for selected category
  const currentFaqs = faqData[selectedCategory];

  return (
    <>
      <Header />

      {/* FAQ BANNER */}
      <section className="relative h-[550px] w-full overflow-hidden">
        <Image
          src="/faq-banner-en.png"
          alt="Frequently Asked Questions"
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
              onClick={() => {
                setSelectedCategory(item.id);
                setActiveFaq(0);
              }}
              className={`flex min-h-[68px] items-center justify-center gap-3 rounded-xl border px-3 py-3 text-sm font-bold shadow-sm transition-all duration-300 sm:text-base
                ${
                  selectedCategory === item.id
                    ? "border-[#e99b50] bg-[#fff0df] text-[#8b2920]"
                    : "border-[#eee2d6] bg-white text-[#392522] hover:-translate-y-1 hover:border-[#e99b50] hover:bg-[#fff8ef]"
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
              Frequently Asked Questions
            </h2>

            <div className="space-y-2">
              {currentFaqs.map((faq, index) => (
                <div
                  key={`${selectedCategory}-${index}`}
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
                Still Have Questions?
              </h3>

              <p className="mt-2 text-sm text-[#584a42]">
                Our team is here to help you.
              </p>

              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("openMarathiPopup"))
                }
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e77a28] to-[#c92125] px-8 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                Contact Us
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

      <Footer />
    </>
  );
};

export default FaqEnglish;
