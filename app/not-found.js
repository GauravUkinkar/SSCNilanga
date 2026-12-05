
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LangaugeToggle from "@/components/LangaugeToggle";

export default function NotFound() {
  const pathname = usePathname();

  // Detect website language
  const isEnglish = pathname?.endsWith("-en");

  const content = isEnglish
    ? {
        title: "Oops! Page Not Found",
        description:
          "The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.",
        button: "Back to Home",
        footer: "Smart City Nilanga",
      }
    : {
        title: "अरेरे! पेज सापडले नाही",
        description:
          "तुम्ही शोधत असलेले पेज काढून टाकले असावे, त्याचे नाव बदलले असावे किंवा ते सध्या उपलब्ध नसावे.",
        button: "मुख्यपृष्ठावर जा",
        footer: "स्मार्ट सिटी निलंगा",
      };

  return (
    <>
      <Header />

      <main className="min-h-[65vh] flex items-center justify-center bg-[#F4E9C9] px-5 py-16">
        <div className="max-w-2xl w-full text-center">

          {/* Error Code */}
          <h1 className="text-[120px] md:text-[200px] leading-none font-extrabold text-[#BC060C]">
            404
          </h1>

          {/* Heading */}
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-5 mb-4">
            {content.title}
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-sm md:text-base leading-7 max-w-lg mx-auto mb-8">
            {content.description}
          </p>

          {/* Home Button */}
          <Link
            href={isEnglish ? "/home-en" : "/"}
            className="inline-flex items-center justify-center px-8 py-3 bg-[#BC060C] text-white font-semibold rounded-md hover:bg-[#99040A] hover:-translate-y-1 transition-all duration-300"
          >
            {content.button}
          </Link>

          {/* Footer Text */}
          <p className="mt-10 text-sm text-gray-500">
            {content.footer}
          </p>

        </div>
      </main>

      <Footer />

      {/* Language Toggle */}
      <div className="fixed bottom-5 right-5 z-[999]">
        <LangaugeToggle />
      </div>
    </>
  );
}
