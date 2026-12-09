
"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Image from "next/image";
import React, { useState } from "react";

const FaqEnglish = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  const categories = [
    { id: "general", title: "General Information", icon: "ⓘ" },
    { id: "projects", title: "Projects & Development", icon: "▦" },
    { id: "facilities", title: "Facilities & Infrastructure", icon: "♧" },
    { id: "investment", title: "Investment & Enquiries", icon: "▤" },
  ];

  const faqs = [
    {
      question: "Where is Shri Swami Samarth Smart City, Nilanga located?",
      answer:
        "For accurate project location, available facilities and current development status, please contact our team for official information.",
    },
    {
      question: "What facilities are available in the project?",
      answer:
        "You can get detailed information about the available facilities, infrastructure and other amenities by contacting our office.",
    },
    {
      question:
        "Where can I get information about residential and commercial spaces?",
      answer:
        "For information about the availability and details of residential and commercial spaces, please contact our team.",
    },
    {
      question: "How can I get updates about the project's development?",
      answer:
        "The latest updates and important announcements regarding project development will be available on our website.",
    },
    {
      question: "Whom should I contact for more information?",
      answer:
        "For further information and enquiries, please call us on our official contact number.",
    },
  ];

  return (
    <>
      <Header />

      {/* FAQ BANNER */}
      <section className="relative h-[550px] w-full overflow-hidden">
        <Image
          src="/faq-banner-en.png"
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
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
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
              Frequently Asked Questions
            </h2>

            <div className="space-y-2">
              {faqs.map((faq, index) => (
                <div
                  key={index}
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
