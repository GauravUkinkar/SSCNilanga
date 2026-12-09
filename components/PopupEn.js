
"use client";

import React, { useState, useEffect } from "react";

const PopupEn = ({ isOpen: isOpenProp, onClose, onLanguageChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    contact: "",
    email: "",
    intrestedInBuying: "",
    message:"",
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

    window.addEventListener("openEnglishPopup", openHandler);

    return () => {
      window.removeEventListener("openEnglishPopup", openHandler);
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
        throw new Error(
          result.message || "Failed to submit enquiry"
        );
      }
      const result = await response.json();
      console.log("Contact API response:", result);

      alert("Your enquiry has been submitted successfully!");

      setFormData({
        name: "",
        address: "",
        contact: "",
        email: "",
        intrestedInBuying: "",
        message:"",
      });

      closePopup();

    } catch (error) {
      console.error("Contact API Error:", error);

      alert(
        error.message || "Something went wrong. Please try again."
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

          <h2 className="text-4xl font-bold mb-2 leading-tight">
            Enquire Now
          </h2>

          <hr className="mb-6 border-black/20" />

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-2 text-sm text-gray-700">
                Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-700">
                Address
              </label>

              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="Your Address"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-700">
                Mobile No.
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
                placeholder="Mobile Number"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-700">
                Email ID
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
                Interested in Buying
              </label>

              <select
                name="intrestedInBuying"
                value={formData.intrestedInBuying}
                onChange={handleChange}
                required
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm text-gray-700">
                Message
              </label>
              <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              requiredrows={4}
              className="w-full bg-white border border-gray-200 rounded-m px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100 resize-none"
              placeholder="Write your Message..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-red-700 hover:bg-red-800 disabled:bg-gray-500 text-white px-6 py-2 rounded-md mx-auto block w-max"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default PopupEn;
