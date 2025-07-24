import Blogcard from '@/components/blogcard'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import LangaugeToggle from '@/components/LangaugeToggle'
import React from 'react'

const News = () => {



























  return (
    <>
      <Header />
      <LangaugeToggle addr="/news" />
      <div className="parent bg-black/10">
        <div className="container !py-[100px] ">
          <h1 className='text-4xl font-[700] text-center '>Latest News</h1>

          <div className="flex w-full  flex-wrap justify-center  gap-4 mt-[50px]">
            <Blogcard title="g" />
            <Blogcard />
            <Blogcard />
            <Blogcard />
            <Blogcard />

          </div>

        </div>

      </div>

      <Footer />
    </>
  )
}

export default News
