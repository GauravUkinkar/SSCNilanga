import Header from '@/components/Header'
import LangaugeToggle from '@/components/LangaugeToggle'
import Image from 'next/image'
import React from 'react'

const contact = () => {
    return (
        <>
            <Header />
            <LangaugeToggle addr="/contact" />
            <div className="parent bg-[#ffefe6]">
                <div className="container ">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 pt-25">
                        <div className="flex h-[300px] w-[300px] relative">
                            <Image className='object-cover ' src="/contact-1.jpg" alt="Contact 1" fill />

                        </div>
                        <div className="flex h-[300px] w-[300px] relative">
                            <Image className='object-cover ' src="/contact-2.jpg" alt="Contact 1" fill />

                        </div>
                        <div className="flex h-[300px] w-[300px] relative">
                            <Image className='object-cover ' src="/contact-3.jpg" alt="Contact 1" fill />

                        </div>
                        <div className="flex h-[300px] w-[300px] relative">
                            <Image className='object-cover ' src="/contact.4.png" alt="Contact 1" fill />

                        </div>


                    </div>


                </div>
            </div>
            <div>

            </div>
        </>
    )
}

export default contact
