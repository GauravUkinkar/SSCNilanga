
"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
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
        question: "Where is Shri Swami Samarth Smart City located?",
        answer:
          " Shri Swami Samarth Smart City is a planned city on 50+ acres, 5 km from Nilanga bus station, near NH 752K. Find us on Google Maps: [Google Maps link]",
      },
      {
        question: " What types of plots are available?",
        answer:
          "We offer both residential and commercial plots. For plot sizes, availability and prices, call or WhatsApp us on 7050705078, or fill in the enquiry form.",
      },
      {
        question: "What facilities will the city have?",
        answer:
          " A secured single gate with CCTV, underground power and water, a water supply tank, gardens, a temple, playgrounds and sports courts, a walking track, a clubhouse with swimming pool and a community centre. A CBSE school, hospital or clinic and bank are also planned.",
      },
      {
        question: "Can I see the documents before deciding?",
        answer:
          " Yes. The official documents are available to view. Visit the site office, or message us on WhatsApp and we will arrange it. [Add approval / RERA number here, only if it applies.]",
      },
      {
        question: "Is loan assistance available?",
        answer:
          "Yes. Our loan desk guides you free of charge on documents, eligibility and an EMI estimate. Loan approval is subject to the bank's terms.",
      },
            {
        question: "I live in Pune, Mumbai or Hyderabad. How can I buy from there?",
        answer:
          " Download the e-brochure, take the virtual tour, and message us on WhatsApp for a live video tour. When you can travel, book a site visit through the form or WhatsApp, and our team will take you through the layout, documents and booking steps.",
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

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setActiveFaq(0);
  };

  const currentFaqs = faqData[selectedCategory];

  return (
    <>
      <Header />

      {/* FAQ PAGE TITLE */}
      <section className="mt-[80px] grid min-h-[220px] w-full place-items-center bg-[#F8F8F8] px-4 py-12">
        <div className="flex flex-col items-center">
          <div className="mb-5 h-1.5 w-16 rounded-full bg-[#BC060C]"></div>

          <h1 className="m-0 text-center text-2xl font-bold tracking-wide text-[#142342] sm:text-3xl lg:text-4xl">
            Frequently Asked Questions
          </h1>

          <p className="mt-4 text-center text-sm text-[#979694] sm:text-base">
            Find answers to your questions about our project.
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
              className={`group flex min-h-[65px] items-center justify-center gap-3 rounded-xl border px-2 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-1 sm:text-base ${
                selectedCategory === item.id
                  ? "border-[#BC060C] bg-[#BC060C] text-white shadow-lg shadow-red-900/15"
                  : "border-[#142342]/10 bg-white text-[#142342] shadow-sm hover:border-[#BC060C] hover:bg-[#FCEEEF]"
              }`}
            >
              <span
                className={`text-3xl transition-colors ${
                  selectedCategory === item.id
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
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              {currentFaqs.map((faq, index) => (
                <div
                  key={`${selectedCategory}-${index}`}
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
                        ? "bg-[var(--accentLight)]"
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
                Still Have Questions?
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#979694]">
                Our team is here to help you.
              </p>

              {/* CONTACT POPUP BUTTON */}
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("openMarathiPopup"))
                }
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#BC060C] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#142342] hover:shadow-xl"
              >
                Contact Us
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

      <Footer />
    </>
  );
};

export default FaqEnglish;
