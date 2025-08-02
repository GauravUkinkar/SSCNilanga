import Footer from '@/components/Footer'
import Header from '@/components/Header'
import LangaugeToggle from '@/components/LangaugeToggle'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const contact = () => {
    return (
        <>
            <Header />
            <LangaugeToggle addr="/contact" />
            <div className="parent bg-[#ffefe6]">
                <div className="container ">
                    <div className="grid grid-cols-4 gap-4 mb-10 pt-25 w-full overflow-x-scroll ">
                        <div className="flex aspect-square min-w-[300px]  relative rounded-xl  overflow-hidden">
                            <Image className='object-cover ' src="/contact-1.jpg" alt="Contact 1" fill />

                        </div>
                        <div className="flexaspect-square relative rounded-xl  overflow-hidden">
                            <Image className='object-cover ' src="/contact-2.jpg" alt="Contact 1" fill />

                        </div>
                        <div className="flexaspect-square relative rounded-xl  overflow-hidden">
                            <Image className='object-cover ' src="/contact-3.jpg" alt="Contact 1" fill />

                        </div>
                        <div className="flexaspect-square relative rounded-xl  overflow-hidden">
                            <Image className='object-cover ' src="/contact.4.png" alt="Contact 1" fill />

                        </div>


                    </div>
                    {/* <div className="grid grid-cols-2 text-center mb-8 ">
                        <div>
                            <h2 className="text-xl font-bold">Download E-Brochure</h2>
                            <p className="text-gray-500">Click the link below to download E-brochure</p>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">Virtual Tour</h2>
                            <p className="text-gray-500">Click the link below to download E-brochure</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-5">

                        <div className="bg-white p-3 rounded-xl shadow flex ">
                            <Image src="/contact-5.jpg" alt="Brochure" className='rounded-md' width={300} height={200} />
                            <div className="flex flex-col gap-10 px-5">
                                <h3 className="mt-4 font-semibold text-lg">Smart City Nilanga E-Brochure</h3>
                                <Link href={"https://drive.google.com/file/d/1AtJbf7xXjKXuH09gItgXDwcZT5Nr3aIn/view"} target='_blank' className="btn w-fit">Download</Link>
                            </div>
                        </div>


                        <div className="bg-white p-6 rounded-xl shadow flex items-center justify-center text-[#bc060c] text-2xl font-bold">
                            Coming Soon...
                        </div>
                    </div> */}


                </div>
            </div>
            <div>

            </div>
            {/* <Footer /> */}
        </>
    )
}

export default contact
