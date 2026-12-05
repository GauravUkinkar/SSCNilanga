"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LangaugeToggle = () => {
  const pathname = usePathname();

  // Disable language toggle only on Terms & Conditions page
  if (pathname === "/termsandcondition") {
    return null;
  }

  const getLanguageUrl = () => {
    if (pathname === "/") {
      return "/home-en";
    }

    if (pathname === "/home-en") {
      return "/";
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