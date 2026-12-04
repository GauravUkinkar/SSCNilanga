
"use client";

import React from "react";
import Link from "next/link";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import LangaugeToggle from "./LangaugeToggle";

const FloatingActions = () => {
  const phoneNumber = "917050705078";

  return (
    <div className="fixed bottom-5 right-3 sm:bottom-[50px] sm:right-[20px] z-[1000]">
      <div className="flex flex-col items-center gap-3">

        {/* WhatsApp */}
        <a
          href={`https://wa.me/${phoneNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-green-500 text-white shadow-lg hover:scale-110 transition"
        >
          <FaWhatsapp size={25} />
        </a>

        {/* Call */}
        <a
          href={`tel:+${phoneNumber}`}
          aria-label="Call us"
          className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-blue-600 text-white shadow-lg hover:scale-110 transition"
        >
          <FaPhoneAlt size={20} />
        </a>

        {/* Language */}
        <div className="hover:scale-110 transition">
          <LangaugeToggle />
        </div>

      </div>
    </div>
  );
};

export default FloatingActions;
