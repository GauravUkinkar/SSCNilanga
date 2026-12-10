
"use client";

import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";

const HomeMarquee = () => {
  const [activeGroup, setActiveGroup] = useState(0);

  const PHONE = "7050705078";
  const WHATSAPP = "917050705078";
  const STORAGE_KEY = "smartCityMarqueeStart";
  const ROTATION_DAYS = 15;

  const announcements = [
    {
      text: "Residential and Commercial Plots for Sale Now! Contact ",
      action: "call",
    },
    {
      text: "Residential and Commercial Plots for Sale Now! Book your free site visit: ",
      action: "call",
    },
    {
      text: "Plots for Sale in Nilanga | 50+ Acre Planned City | Call ",
      action: "call",
    },
    {
      text: "Now Selling: Residential and Commercial Plots | WhatsApp ",
      action: "whatsapp",
    },
    {
      text: "Secure Single-Gate Community | Underground Power and Water | Plots for Sale Now! Call ",
      action: "call",
    },
    {
      text: "Easy Loan Assistance Available | Residential and Commercial Plots for Sale Now! Call ",
      action: "call",
    },
    {
      text: "Site Visits Open This Weekend! Book your slot: ",
      action: "call",
    },
    {
      text: "Download the E-Brochure | Plots for Sale Now! Contact ",
      action: "call",
    },
    {
      text: "Republic Day Site-Visit Event: [date / time] | Register: ",
      action: "call",
    },
    {
      text: "Living in Pune, Mumbai or Hyderabad? Take a live video tour on WhatsApp: ",
      action: "whatsapp",
    },
  ];

  // Automatic 15-day announcement rotation
  useEffect(() => {
    const updateGroup = () => {
      let startDate = localStorage.getItem(STORAGE_KEY);

      if (!startDate) {
        startDate = Date.now().toString();
        localStorage.setItem(STORAGE_KEY, startDate);
      }

      const elapsedDays =
        (Date.now() - Number(startDate)) / (1000 * 60 * 60 * 24);

      const group = Math.floor(elapsedDays / ROTATION_DAYS) % 3;

      setActiveGroup(group);
    };

    updateGroup();

    const interval = setInterval(updateGroup, 60000);

    return () => clearInterval(interval);
  }, []);

  // Show 4 announcements per group
  const visibleAnnouncements = announcements.slice(
    activeGroup * 4,
    activeGroup * 4 + 4
  );

  return (
    <div className="w-full z-40">
      <Marquee
        className="bg-[var(--white)] text-[var(--accent)] px-3 py-2 w-full"
        pauseOnHover
        speed={45}
        gradient={false}
      >
        {visibleAnnouncements.map((item, index) => (
          <span
            key={`${activeGroup}-${index}`}
            className="px-6 inline-block text-sm font-medium"
          >
            {item.text}

            {item.action === "whatsapp" ? (
              <a
                href={`https://wa.me/${WHATSAPP}?text=Hello%2C%20I%20am%20interested%20in%20Smart%20City%20Nilanga.`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold hover:underline"
              >
                {PHONE}
              </a>
            ) : (
              <a
                href={`tel:${PHONE}`}
                className="font-bold hover:underline"
              >
                {PHONE}
              </a>
            )}

            <span className="ml-6 text-gray-400">◆</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
};

export default HomeMarquee;
