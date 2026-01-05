"use client"
import React, { useState, useEffect } from 'react'
import LangaugeToggle from './LangaugeToggle';


const popup_en = ({ isOpen: isOpenProp, onClose }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (typeof isOpenProp === "boolean") {
      setIsOpen(isOpenProp);
    }
  }, [isOpenProp]);

  useEffect(() => {
    const openHandler = () => setIsOpen(true);
    window.addEventListener("openEnquirePopup", openHandler);
    return () => window.removeEventListener("openEnquirePopup", openHandler);
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    if (typeof onClose === "function") onClose();
  };

  if (!isOpen) return null;


    return (
      <>
      <LangaugeToggle addr="/popup"/>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-start pt-[110px] z-40" onClick={closePopup}>
        <div className="bg-[#fbe3d3] rounded-lg w-full max-w-[480px] max-h-[calc(100vh-160px)] overflow-y-auto relative shadow-xl py-6 px-6 sm:px-8 mx-4 mt-6" onClick={(e) => e.stopPropagation()}>

          <button
            className="absolute top-3 right-3 text-white bg-red-600 hover:bg-red-700 rounded-full w-10 h-10 flex items-center justify-center text-xl shadow-lg"
            onClick={closePopup}
            aria-label="Close popup"
          >
            ×
          </button>

          <h2 className="text-4xl font-bold mb-2 leading-tight">Enquire Now</h2>
          <hr className="mb-6 border-black/20" />

          <form className="space-y-5">
            <div>
              <label className="block mb-2 text-sm text-gray-700">Name</label>
              <input
                type="text"
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm text-gray-700">Address</label>
              <input
                type="text"
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="Your Address"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm text-gray-700">Mobile No.</label>
              <input
                type="text"
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="Mobile Number"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm text-gray-700">Email ID</label>
              <input
                type="email"
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm text-gray-700">Interested in Buying</label>
              <select className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100">
                <option>Select</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm text-gray-700">Feedback</label>
              <textarea className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 h-28 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100" placeholder="Your Message"></textarea>
            </div>

            <button
              type="submit"
              className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 rounded-md mx-auto block w-max"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
      </>
    )

}

export default popup_en
