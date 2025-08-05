"use client"
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import LangaugeToggle from '@/components/LangaugeToggle'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import HeaderMarthi from '@/components/HeaderMarathi'
import FooterMarathi from '@/components/FooterMarathi'

const contact = () => {
  return (
    <>
      <HeaderMarthi />
      <LangaugeToggle addr="/contact-en" />
      <div className="parent bg-[#ffefe6]">
        <div className="container ">
          <Swiper
            slidesPerView={3}
            spaceBetween={30}
            pagination={{ clickable: true }}
            modules={[Pagination]}
            className="mySwiper  "
            breakpoints={{

              300: {
                slidesPerView: 1,
                spaceBetween: 10
              },

              768: {
                slidesPerView: 2,
                spaceBetween: 30
              },

              1024: {
                slidesPerView: 3,
                spaceBetween: 30
              }
            }}
          >
            <SwiperSlide>
              <div className="flex aspect-square min-w-[300px] relative rounded-xl overflow-hidden">
                <Image className="object-cover" src="/contact-1.jpg" alt="Contact 1" fill />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="flex aspect-square relative rounded-xl overflow-hidden">
                <Image className="object-cover" src="/contact-2.jpg" alt="Contact 2" fill />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="flex aspect-square relative rounded-xl overflow-hidden">
                <Image className="object-cover" src="/contact-3.jpg" alt="Contact 3" fill />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="flex aspect-square relative rounded-xl overflow-hidden">
                <Image className="object-cover" src="/contact.4.png" alt="Contact 4" fill />
              </div>
            </SwiperSlide>
          </Swiper>




          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 py-8">

            <div className="text-center">
              <h2 className="text-xl font-bold py-3">डाऊनलोड इ-ब्रोशर</h2>
              <p className="text-gray-500 pb-3">ई-ब्रोशर डाऊनलोड करण्यासाठी खालील लिंकवर क्लिक करा</p>
              <div className="bg-white rounded-3xl p-4 shadow-lg">
                <div className="flex flex-col md:flex-row items-center gap-4">
                  <Image
                    src="/contact-5.jpg"
                    alt="Brochure"
                    className='rounded-2xl w-full md:w-[300px] h-auto object-cover'
                    width={300}
                    height={200}
                  />
                  <div className="flex flex-col gap-4 px-2 md:px-5 items-center">
                    <h3 className="font-semibold text-lg">स्मार्ट सिटी निलंगा
                      ई-ब्रोशर</h3>
                    <Link
                      href="https://drive.google.com/file/d/1AtJbf7xXjKXuH09gItgXDwcZT5Nr3aIn/view"
                      target='_blank'
                      className="btn w-fit mx-auto md:mx-0"
                    >
                      डाऊनलोड
                    </Link>
                  </div>
                </div>
              </div>
            </div>


            <div className="text-center">
              <h2 className="text-xl font-bold py-3">व्हर्चुअल टूर</h2>
              <p className="text-gray-500 pb-3">व्हर्चुअल टूरसाठी क्युआर कोड स्कॅन करा</p>
              <div className="bg-white rounded-2xl shadow-lg flex items-center justify-center text-[#bc060c] text-2xl font-bold min-h-[245px]">
                लवकरच येत आहे...
              </div>
            </div>
          </div>



        </div>
      </div>
      <div>

      </div>
      <FooterMarathi />
    </>
  )
}

export default contact
