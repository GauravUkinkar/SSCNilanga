
"use client";

import React, { useState, useEffect } from "react";

const Popup = ({ isOpen: isOpenProp, onClose, onLanguageChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    contact: "",
    email: "",
    intrestedInBuying: "",
  });

  // Google Apps Script Web App URL
  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbxayry5r_0k7O4uimSad0X36JTMpUm8rjEvsve4zdOre2oeRU96685hwkJhHjydWynh/exec";

  // API Secret configured in Google Apps Script
  const API_SECRET = "SmartCity@2026#EnquirySecure1234";

  useEffect(() => {
    if (typeof isOpenProp === "boolean") {
      setIsOpen(isOpenProp);
    }
  }, [isOpenProp]);

  useEffect(() => {
    const openHandler = () => setIsOpen(true);

    window.addEventListener("openMarathiPopup", openHandler);

    return () => {
      window.removeEventListener("openMarathiPopup", openHandler);
    };
  }, []);

  const closePopup = () => {
    setIsOpen(false);

    if (typeof onClose === "function") {
      onClose();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    try {
      setLoading(true);

      const nameParts = formData.name.trim().split(/\s+/);

      const payload = {
        firstName: nameParts[0] || "",
        lastName: nameParts.slice(1).join(" "),
        email: formData.email.trim(),
        contact: formData.contact,
        creationDate: new Date().toISOString(),
        intrestedInBuying: formData.intrestedInBuying,
        address: formData.address.trim(),
        token: API_SECRET,
      };

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(
          result.message || "चौकशी जमा करण्यात अयशस्वी."
        );
      }

      alert("आपली चौकशी यशस्वीरित्या जमा झाली!");

      setFormData({
        name: "",
        address: "",
        contact: "",
        email: "",
        intrestedInBuying: "",
      });

      closePopup();

    } catch (error) {
      console.error("Google Sheet Error:", error);

      alert(
        error.message || "चौकशी जमा करताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा."
      );

    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-start pt-[110px] z-[1100]"
        onClick={closePopup}
      >
        <div
          className="bg-[#fbe3d3] rounded-lg w-full max-w-[480px] max-h-[calc(100vh-160px)] overflow-y-auto relative shadow-xl py-6 px-6 sm:px-8 mx-4 mt-6"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="absolute top-3 right-3 text-white bg-red-600 hover:bg-red-700 rounded-full w-10 h-10 flex items-center justify-center text-xl shadow-lg"
            onClick={closePopup}
            aria-label="Close popup"
          >
            ×
          </button>

          <h2 className="text-4xl font-bold mb-2 leading-tight">
            चौकशी करा
          </h2>

          <hr className="mb-6 border-black/20" />

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-2 text-sm text-gray-700">
                नाव
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="आपले नाव"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-700">
                पत्ता
              </label>

              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="आपला पत्ता"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-700">
                मोबाईल क्र.
              </label>

              <input
                type="tel"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                required
                pattern="[0-9]{10}"
                maxLength={10}
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="मोबाईल नंबर"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-700">
                ईमेल आयडी
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-700">
                खरेदी करण्यास इच्छुक
              </label>

              <select
                name="intrestedInBuying"
                value={formData.intrestedInBuying}
                onChange={handleChange}
                required
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
              >
                <option value="">निवडा</option>
                <option value="हो">हो</option>
                <option value="नाही">नाही</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-red-700 hover:bg-red-800 disabled:bg-gray-500 text-white px-6 py-2 rounded-md mx-auto block w-max"
            >
              {loading ? "जमा होत आहे..." : "जमा करा"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Popup;
