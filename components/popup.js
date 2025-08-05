"use client"
import React, { useState } from 'react'


const popupmarathi = () => {
    const [isOpen, setIsOpen] = useState(false);
    const togglePopup = () => setIsOpen(!isOpen);
    return (
        <div>
            <>
                <div className="p-6">

                    <button
                        onClick={togglePopup}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                    >
                        चौकशी करा
                    </button>


                    {isOpen && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                            <div className="bg-[#fbe3d3] rounded-lg p-6 w-full max-w-md relative shadow-xl">

                                <button
                                    className="absolute top-3 right-3 text-white bg-red-700 hover:bg-red-800 rounded-full w-7 h-7 text-center text-lg"
                                    onClick={togglePopup}
                                >
                                    ×
                                </button>

                                <h2 className="text-2xl font-bold mb-4">चौकशी करा</h2>
                                <hr className="mb-4 border-black" />

                                <form className="space-y-4">
                                    <div>
                                        <label className="block mb-1">नाव</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border rounded-md"
                                        />
                                    </div>
                                    <div>
                                        <label className="block mb-1">पत्ता</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border rounded-md"
                                        />
                                    </div>
                                    <div>
                                        <label className="block mb-1">मोबाईल क्र.</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border rounded-md"
                                        />
                                    </div>
                                    <div>
                                        <label className="block mb-1">ईमेल आयडी</label>
                                        <input
                                            type="email"
                                            className="w-full px-3 py-2 border rounded-md"
                                        />
                                    </div>
                                    <div>
                                        <label className="block mb-1">खरेदी करण्यास इच्छुक</label>
                                        <select className="w-full px-3 py-2 border rounded-md">
                                            <option>निवडा</option>
                                            <option>हो</option>
                                            <option>नाही</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block mb-1">प्रतिक्रिया</label>
                                        <textarea className="w-full px-3 py-2 border rounded-md" />
                                    </div>

                                    <button
                                        type="submit"
                                        className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded mx-auto block"
                                    >
                                        जमा करा
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}
                </div>



            </>

        </div>
    )
}

export default popupmarathi
