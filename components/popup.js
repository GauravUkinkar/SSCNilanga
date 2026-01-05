"use client"
import React, { useState, useEffect } from 'react'
import LangaugeToggle from './LangaugeToggle';



const Popup = ({ isOpen: isOpenProp, onClose }) => {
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
        <LangaugeToggle addr="/popup_en"/>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-start pt-[110px] z-40" onClick={closePopup}>
        <div className="bg-[#fbe3d3] rounded-lg w-full max-w-[480px] max-h-[calc(100vh-160px)] overflow-y-auto relative shadow-xl py-6 px-6 sm:px-8 mx-4 mt-6" onClick={(e) => e.stopPropagation()}>

          <button
            className="absolute top-3 right-3 text-white bg-red-600 hover:bg-red-700 rounded-full w-10 h-10 flex items-center justify-center text-xl shadow-lg"
            onClick={closePopup}
            aria-label="Close popup"
          >
            ×
          </button>

          <h2 className="text-4xl font-bold mb-2 leading-tight">चौकशी करा</h2>
          <hr className="mb-6 border-black/20" />

          <form className="space-y-5">
            <div>
              <label className="block mb-2 text-sm text-gray-700">नाव</label>
              <input
                type="text"
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="आपले नाव"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm text-gray-700">पत्ता</label>
              <input
                type="text"
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="आपला पत्ता"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm text-gray-700">मोबाईल क्र.</label>
              <input
                type="text"
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="मोबाईल नंबर"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm text-gray-700">ईमेल आयडी</label>
              <input
                type="email"
                className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm text-gray-700">खरेदी करण्यास इच्छुक</label>
              <select className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100">
                <option>निवडा</option>
                <option>हो</option>
                <option>नाही</option>
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm text-gray-700">प्रतिक्रिया</label>
              <textarea className="w-full bg-white border border-gray-200 rounded-md px-4 py-3 h-28 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-100" placeholder="आपला संदेश"></textarea>
            </div>

            <button
              type="submit"
              className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 rounded-md mx-auto block w-max"
            >
              जमा करा
            </button>
          </form>
        </div>
      </div>
      </>
    )

}

export default Popup
