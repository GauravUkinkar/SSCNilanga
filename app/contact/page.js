import Header from '@/components/Header'
import LangaugeToggle from '@/components/LangaugeToggle'
import Image from 'next/image'
import React from 'react'

const Contact = () => {
  return (
    <>
      <Header />
      <LangaugeToggle />
      <div className="flex flex-col w-full ">
        <div className="flex w-50px h-80px bg-red"></div>
        <Image src="/SliderH1.Jpg" alt="About" className="object-cover" height={500} width={500} />

      </div>
    </>
  )
}

export default Contact;