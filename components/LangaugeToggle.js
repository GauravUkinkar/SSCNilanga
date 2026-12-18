
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LangaugeToggle = () => {
  const pathname = usePathname();

  // Disable language toggle only on Terms & Conditions page
  if (pathname === "/termsandcondition" ||
    pathname === "/privacypolicy"
  ) {
    return null;
  }


  const getLanguageUrl = () => {
    // Home page
    if (pathname === "/") {
      return "/home-en";
    }

    if (pathname === "/home-en") {
      return "/";
    }

    // Marathi News to English News
    if (pathname.startsWith("/news/")) {
      return pathname.replace("/news/", "/news-en/");
    }

    // English News to Marathi News
    if (pathname.startsWith("/news-en/")) {
      return pathname.replace("/news-en/", "/news/");
    }

    // English to Marathi
    if (pathname.endsWith("-en")) {
      return pathname.replace(/-en$/, "");
    }

    // Marathi to English
    return `${pathname}-en`;
  };

  return (
    <Link
      href={getLanguageUrl()}
      className="flex items-center justify-center bg-[var(--accent)] p-1 rounded-lg cursor-pointer"
      aria-label="Change language"
    >
      <Image
        src="/language.png"
        width={40}
        height={40}
        alt="Change language"
      />
    </Link>
  );
};

export default LangaugeToggle;
