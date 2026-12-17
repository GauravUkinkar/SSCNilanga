"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "1. Introduction",
      content: [
        "Welcome to Shri Swami Samarth Smart City Nilanga. We respect your privacy and are committed to protecting the personal information of visitors who access our website.",
        "This Privacy Policy explains how we collect, use, store, and protect your information when you visit our website, submit an enquiry, or interact with our services.",
        "By using this website, you agree to the practices described in this Privacy Policy."
      ]
    },
    {
      title: "2. Information We Collect",
      content: [
        "We may collect the following types of information when you use our website:"
      ],
      points: [
        "Personal Information: Name, email address, mobile number, residential address, and other details voluntarily submitted through enquiry or contact forms.",
        "Enquiry Information: Details about your interest in plots, properties, projects, investments, or other services offered through the website.",
        "Technical Information: IP address, browser type, device information, operating system, pages visited, and website usage information.",
        "Communication Information: Information shared with us through emails, telephone calls, or other communication channels."
      ]
    },
    {
      title: "3. How We Use Your Information",
      content: [
        "The information collected through our website may be used for the following purposes:"
      ],
      points: [
        "To respond to your enquiries and requests.",
        "To provide information about our projects, properties, and services.",
        "To contact you regarding your interest in our developments.",
        "To improve website functionality and user experience.",
        "To maintain website security and prevent fraudulent activities.",
        "To comply with applicable legal and regulatory requirements.",
        "To communicate important updates, announcements, or service-related information."
      ]
    },
    {
      title: "4. Cookies and Tracking Technologies",
      content: [
        "Our website may use cookies and similar technologies to improve browsing experience, understand visitor preferences, and analyse website traffic.",
        "Cookies are small text files stored on your device by your browser. You can manage or disable cookies through your browser settings. Please note that disabling cookies may affect certain website functionalities."
      ]
    },
    {
      title: "5. Sharing and Disclosure of Information",
      content: [
        "We do not sell or rent your personal information to third parties.",
        "However, your information may be shared in the following circumstances:"
      ],
      points: [
        "With authorised employees and representatives who need the information to respond to your enquiries.",
        "With trusted service providers who assist us in operating and maintaining our website or services, subject to appropriate safeguards.",
        "When required by applicable laws, regulations, court orders, or government authorities.",
        "When necessary to protect our legal rights, property, safety, or prevent fraudulent activities."
      ]
    },
    {
      title: "6. Data Security",
      content: [
        "We take reasonable technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, loss, or misuse.",
        "Although we strive to protect your information, no method of electronic transmission or internet storage is completely secure. Therefore, we cannot guarantee absolute security of information transmitted through the internet."
      ]
    },
    {
      title: "7. Third-Party Websites and Services",
      content: [
        "Our website may contain links to third-party websites, maps, social media platforms, or external services for your convenience.",
        "We are not responsible for the privacy policies, content, or security practices of these external websites. We encourage visitors to review the privacy policies of third-party websites before sharing their personal information."
      ]
    },
    {
      title: "8. Data Retention",
      content: [
        "We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, respond to enquiries, provide services, comply with legal obligations, and resolve disputes."
      ]
    },
    {
      title: "9. Your Privacy Rights",
      content: [
        "Subject to applicable laws, you may have the right to:"
      ],
      points: [
        "Request access to the personal information you have shared with us.",
        "Request correction or updating of inaccurate personal information.",
        "Request deletion of personal information where legally permissible.",
        "Withdraw consent for certain communications or processing activities.",
        "Raise concerns or submit complaints regarding the handling of your personal information."
      ]
    },
    {
      title: "10. Children's Privacy",
      content: [
        "Our website and services are not specifically directed towards children. We do not knowingly collect personal information from children without appropriate consent where required by applicable law. If you believe that a child has provided personal information to us, please contact us so that appropriate action can be taken."
      ]
    },
    {
      title: "11. Changes to This Privacy Policy",
      content: [
        "We reserve the right to update or modify this Privacy Policy from time to time to reflect changes in our practices, website functionality, or applicable legal requirements.",
        "Any updates will be published on this page along with the revised effective date. Visitors are encouraged to review this page periodically."
      ]
    },
    {
      title: "12. Contact Us",
      content: [
        "If you have any questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please contact us through the contact details provided on our website."
      ]
    }
  ];

  return (
    <>
      <Header />

      {/* Page Banner */}
      <section className="relative flex h-[100px] items-center justify-center px-4 text-center mt-20 bg-[#F8F8F8] ">
        <div className="absolute inset-0" />
        <div className="relative z-10">
          <h1 className="text-3xl font-bold text-[var(--accent)] md:text-5xl pt-20">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-[var(--accent)] md:text-base">
            Your Privacy Matters to Us
          </p>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="bg-[#F8F8F8] px-4 py-12 md:px-10 lg:px-20 lg:py-16">
        <div className="mx-auto max-w-6xl rounded-xl bg-white p-6 shadow-sm md:p-10 lg:p-14">

          <div className="mb-8 border-b border-gray-200 pb-6">
            <h2 className="mb-3 text-2xl font-bold text-[#142342]">
              Privacy Policy
            </h2>
            <p className="text-sm leading-7 text-gray-600">
              At Shri Swami Samarth Smart City Nilanga, we value your trust
              and are committed to respecting and protecting your privacy.
              This policy describes how your information is handled when
              you visit and interact with our website.
            </p>
          </div>

          <div className="space-y-9">
            {sections.map((section, index) => (
              <div key={index}>
                <h3 className="mb-3 border-l-4 border-[#bc060c] pl-4 text-lg font-bold text-[#142342] md:text-xl">
                  {section.title}
                </h3>

                {section.content?.map((paragraph, i) => (
                  <p
                    key={i}
                    className="mb-3 text-justify text-sm leading-8 text-gray-600 md:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.points && (
                  <ul className="ml-5 mt-3 list-disc space-y-2">
                    {section.points.map((point, i) => (
                      <li
                        key={i}
                        className="pl-1 text-justify text-sm leading-7 text-gray-600 md:text-base"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-lg border-l-4 border-[#bc060c] bg-[#F8F8F8] p-5">
            <p className="text-sm leading-7 text-gray-600">
              By continuing to use our website, you acknowledge that you
              have read and understood this Privacy Policy.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;