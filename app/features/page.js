"use client";
import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarathi from "@/components/HeaderMarathi";
import HomeMarquee from "@/components/HomeMarquee";
import HomeMarqueeMarathi from "@/components/HomeMarqueeMarathi";
import HomeSlider from "@/components/HomeSlider";
import HomeSlider2 from "@/components/HomeSlider2";
import HomeSliderMarathi from "@/components/HomeSliderMarathi";
import HomeSliderMarathi2 from "@/components/HomeSliderMarathi2";
import LangaugeToggle from "@/components/LangaugeToggle";
import Image from "next/image";
import React from "react";

const Features = () => {
  return (
    <>
      <HeaderMarathi />
       
      {/* <LangaugeToggle addr="/features-en" /> */}
      <div className="mt-[90px]"></div>
      <HomeMarqueeMarathi />
     

      <HomeSliderMarathi2 />

      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/feature1.jpg" alt="About" width={500} height={400} className="rounded-2xl object-cover"/>
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold">प्रशस्त आणि सुरक्षित</h2>
            <ul>
              <li> भारतातील पहिली तालुकास्तरिय स्मार्ट सिटी </li>
              <li> ५० एकर क्षेत्रातील सर्व सोयी सुविधायुक्त भव्य प्रकल्प </li>
              <li>
                {" "}
                दुतर्फा झाडे असलेले दर्जेदार व प्रशस्त सिमेंट कॉंक्रिट रोड{" "}
              </li>
              <li>
                {" "}
                सीसीटीव्ही निगराणीखाली, सुरक्षित व नियंत्रित सिंगल गेट
                एंट्रएंन्स{" "}
              </li>
              <li> केंद्रित नियंत्रण कक्ष </li>
            </ul>
            <button
              type="button"
              className="btn"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
            </button>
          </div>
        </div>
      </div>

      <div className="parent py-4 ">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row  gap-8">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/feature2.jpg" alt="About" width={500} height={400} className="rounded-2xl object-cover"/>
          </div>
          <div className="w-full flex flex-col justify-center items-center">
            <div className="flex flex-col justify-center items-start gap-2">
              <h2 className="text-2xl font-bold">
                {" "}
                सुंदर व सुनियोजित ऍमिनिटीज्{" "}
              </h2>
              <ul>
                <li> सुशोभित गार्डन आणि ओपन स्पेस </li>
                <li>
                  {" "}
                  भव्य मंदिर सोसायटी इव्हेंट किंवा कार्यक्रमासाठी सुसज्ज असे
                  क्लब हाउस{" "}
                </li>
                <li> लहान मुलांसाठी दर्जेदार ग्राउंड आणि प्ले एरिया </li>
                <li> जेष्ठ नागरिकांसाठी विशेष सुविधा </li>
                <li>
                  {" "}
                  Fनॅच्युरल व्हेंटिलेशन असलेले उत्तम व आरोग्यदायी वातावरण
                </li>
                <li> भव्य आणि निसर्गरम्य वॉकिंग ट्रॅक</li>
              </ul>
              <button
                type="button"
                className="btn"
                onClick={() =>
                  window.dispatchEvent(new Event("openMarathiPopup"))
                }
              >
                आमचे सहकारी
              </button>
            </div>
          </div>
        </div>
      </div>

<div className="parent py-6 bg-[var(--accentLight)]">
  <div className="mx-auto max-w-[1000px] px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

    {/* Content - Left side */}
    <div className="min-w-0 flex flex-col justify-center items-start gap-3 order-2 lg:order-1">
      <h2 className="text-2xl font-bold">
        गृहस्थांसाठी अत्याधुनिक व आरामदायी सुविधा
      </h2>

      <ul className="space-y-3">
        <li>भूमिगत पद्धतीने नियमित व अखंडितपणे वीज, सांडपाणी विल्हेवाट, पाणी व एलपीजी पुरवठा</li>
        <li>हायस्पीड WIFI आणि ब्रॉडबँड सुविधा</li>
        <li>रेनवॉटर हार्वेस्टिंग</li>
        <li>आपत्ती व्यवस्थापन आणि भूकंपरोधक व्यवस्थेने सुसज्ज</li>
      </ul>

      <button
        type="button"
        className="btn"
        onClick={() => window.dispatchEvent(new Event("openMarathiPopup"))}
      >
        आमचे सहकारी
      </button>
    </div>

    {/* Image - Right side */}
    <div className="min-w-0 order-1 lg:order-2">
      <Image
        src="/feature3.jpg"
        alt="About"
        width={500}
        height={400}
        className="block w-full h-auto rounded-2xl object-cover"
      />
    </div>

  </div>
</div>

      <div className="parent py-4 ">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8 ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/feature4.jpg" alt="About" width={500} height={400} className="rounded-2xl object-cover"/>
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold"> आऊटडोअर क्रीडा मैदान</h2>
            <ul>
              <li> फुटबॉल</li>
              <li> कब्बडी </li>
              <li> लॉन टेनिस</li>
              <li> बास्केट बॉल</li>
              <li> जिम्नॅस्टिक्स </li>
              <li> स्केटिंग</li>
              <li> वॉली बॉल</li>
              <li> क्रिकेट</li>
            </ul>
            <button
              type="button"
              className="btn"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
            </button>
          </div>
        </div>
      </div>

      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/feature5.jpg" alt="About" width={500} height={400} className="rounded-2xl object-cover"/>
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold"> इनडोअर क्रीडा मैदान </h2>
            <ul>
              <li> जिम </li>
              <li> टेबल टेनिस </li>
              <li> बॅडमिंटन कोर्ट</li>
              <li> कॅरम</li>
              <li>चेस </li>
              <li>स्नूकर </li>
              <li>योगा </li>
              <li>स्विमिंग पूल </li>
            </ul>
            <button
              type="button"
              className="btn"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
            </button>
          </div>
        </div>
      </div>

      <div className="parent py-4 ">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row  gap-8">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/feature6.jpg" alt="About" width={500} height={400} className="rounded-2xl object-cover"/>
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold">ब्राईट फ्युचर ग्यारंटीड </h2>
            <ul>
              <li>
                {" "}
                दर्जेदार शिक्षणासाठी निलंगा शहरातील राष्ट्रीय दर्जाची CBSE
                शाळा{" "}
              </li>
              <li>
                {" "}
                अत्याधुनिक व सर्व सुविधांनी सुसज्ज मल्टीस्पेशालिस्ट
                हॉस्पिटल{" "}
              </li>
              <li> इलेक्ट्रिक वाहतूक व चार्जिंग स्टेशन </li>
              <li>
                {" "}
                सेंट्रल बिसनेस डिस्ट्रिक्ट डेव्हलपमेंट निलंगा शहरातील पहिले असे
                नियोजित सर्वसमावेशक बिसनेस सेन्टर{" "}
              </li>
            </ul>
            <button
              type="button"
              className="btn"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
            </button>
          </div>
        </div>
      </div>

      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image src="/feature7.jpg" alt="About" width={500} height={400} className="rounded-2xl object-cover"/>
          </div>
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <h2 className="text-2xl font-bold">
              {" "}
              वाढते शहर, गतिमान अर्थव्यवस्था!{" "}
            </h2>
            <ul>
              <li>
                {" "}
                आर्थिक विकासाच्या नव्या संधीचे सोने करण्यासाठी सर्वोत्तम
                वेळ{" "}
              </li>
              <li> भविष्यात अत्यंत वेगाने विकसित होणारे परिसर </li>
              <li> राष्ट्रीय महामार्गाला लागून असे बिसनेस डिस्ट्रिक्ट </li>
              <li> हेलिपॅड </li>
            </ul>
            <button
              type="button"
              className="btn"
              onClick={() =>
                window.dispatchEvent(new Event("openMarathiPopup"))
              }
            >
              आमचे सहकारी
            </button>
          </div>
        </div>
      </div>
      <FooterMarathi />
    </>
  );
};

export default Features;
