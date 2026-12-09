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
    message: "",
  });

  const API_URL =
    "https://internaltomcat.diwise.in/SmartCityAdminPanel/contact/addcontact";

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

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        contact: formData.contact.trim(),
        intrestedInBuying: formData.intrestedInBuying,
        address: formData.address.trim(),
        message: formData.message.trim(),
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("चौकशी जमा करण्यात अयशस्वी.");
      }

      const result = await response.json();

      console.log("Contact API Response:", result);

      alert("आपली चौकशी यशस्वीरित्या जमा झाली!");

      setFormData({
        name: "",
        address: "",
        contact: "",
        email: "",
        intrestedInBuying: "",
        message: "",
      });

      closePopup();
    } catch (error) {
      console.error("Contact API Error:", error);

      alert(
        error.message ||
          "चौकशी जमा करताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा.",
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
          className="bg-[var(--white)] rounded-lg w-full max-w-[480px] max-h-[calc(100vh-160px)] overflow-y-auto relative shadow-xl py-6 px-6 sm:px-8 mx-4 mt-6"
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

          <h2 className="text-4xl font-bold mb-2 leading-tight">चौकशी करा</h2>

          <hr className="mb-6 border-black/20" />

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-2 text-sm text-gray-700">नाव</label>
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
              <label className="block mb-2 text-sm text-gray-700">पत्ता</label>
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

            {/* Message Field */}
            <div>
              <label className="block mb-2 text-sm text-gray-700">संदेश</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100 resize-none"
                placeholder="आपला संदेश लिहा..."
              />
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
