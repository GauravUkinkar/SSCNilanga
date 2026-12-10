
"use client";

import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";

const HomeMarqueeMarathi = () => {
  const [activeGroup, setActiveGroup] = useState(0);

  const PHONE = "7050705078";
  const WHATSAPP = "917050705078";
  const STORAGE_KEY = "smartCityMarqueeStart";
  const ROTATION_DAYS = 15;

  const announcements = [
    {
      text: "निवासी आणि व्यावसायिक प्लॉट्स विक्रीसाठी उपलब्ध! संपर्क: ",
      action: "call",
    },
    {
      text: "आजच बुक करा तुमची मोफत साईट व्हिजिट: ",
      action: "call",
    },
    {
      text: "निलंगा येथे ५०+ एकरांतील सुनियोजित शहर | प्लॉट्स विक्रीसाठी | कॉल करा ",
      action: "call",
    },
    {
      text: "आता उपलब्ध: निवासी आणि व्यावसायिक प्लॉट्स | व्हॉट्सअ‍ॅप: ",
      action: "whatsapp",
    },
    {
      text: "सुरक्षित सिंगल गेट | भूमिगत वीज-पाणी | प्लॉट्स विक्रीसाठी उपलब्ध! संपर्क: ",
      action: "call",
    },
    {
      text: "सुलभ कर्ज मार्गदर्शन उपलब्ध | निवासी आणि व्यावसायिक प्लॉट्स विक्रीसाठी! संपर्क: ",
      action: "call",
    },
    {
      text: "या वीकेंडला साईट व्हिजिट सुरू! तुमचा स्लॉट बुक करा: ",
      action: "call",
    },
    {
      text: "ई-ब्रोशर डाउनलोड करा | प्लॉट्स विक्रीसाठी उपलब्ध! संपर्क: ",
      action: "call",
    },
    {
      text: "प्रजासत्ताक दिन साईट व्हिजिट कार्यक्रम: [तारीख / वेळ] | नोंदणी: ",
      action: "call",
    },
    {
      text: "पुणे, मुंबई किंवा हैदराबादमध्ये राहता? व्हॉट्सअ‍ॅपवर लाइव्ह व्हिडिओ टूर घ्या: ",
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
        (Date.now() - Number(startDate)) /
        (1000 * 60 * 60 * 24);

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
                href={`https://wa.me/${WHATSAPP}?text=नमस्कार,%20मला%20स्मार्ट%20सिटी%20निलंगा%20बद्दल%20माहिती%20हवी%20आहे.`}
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

export default HomeMarqueeMarathi;
