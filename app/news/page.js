import Footer from '@/components/Footer'
import FooterMarathi from '@/components/FooterMarathi'
import Header from '@/components/Header'
import HeaderMarthi from '@/components/HeaderMarathi'
import LangaugeToggle from '@/components/LangaugeToggle'
import React from 'react'

const News = () => {
  return (
    <>
      <HeaderMarthi />
      <LangaugeToggle addr="/news-en" />
      <div>NewsMarathi</div>
      <FooterMarathi />

    </>
  )
}

export default News