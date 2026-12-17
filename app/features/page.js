
"use client";

import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarathi from "@/components/HeaderMarathi";
import HomeMarqueeMarathi from "@/components/HomeMarqueeMarathi";
import HomeSliderMarathi2 from "@/components/HomeSliderMarathi2";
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

      {/* Feature 1 */}
      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse gap-6">
          <div className="w-full min-w-0 flex flex-col justify-center items-center">
            <Image
              src="/feature1.jpg"
              alt="प्रशस्त आणि सुरक्षित"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center gap-2">
            <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
              प्रशस्त आणि सुरक्षित
            </h2>

            <ul className="w-full min-w-0 !left-0 !pl-8">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                भारतातील पहिली तालुकास्तरिय स्मार्ट सिटी
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                ५० एकर क्षेत्रातील सर्व सोयी सुविधायुक्त भव्य प्रकल्प
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                दुतर्फा झाडे असलेले दर्जेदार व प्रशस्त सिमेंट कॉंक्रिट रोड
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                सीसीटीव्ही निगराणीखाली, सुरक्षित व नियंत्रित सिंगल गेट
                एंट्रएंन्स
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                केंद्रित नियंत्रण कक्ष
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

      {/* Feature 2 */}
      <div className="parent py-4">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8">
          <div className="w-full min-w-0 flex flex-col justify-center items-center">
            <Image
              src="/feature2.jpg"
              alt="सुंदर व सुनियोजित ऍमिनिटीज्"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center">
            <div className="w-full min-w-0 flex flex-col justify-center items-center gap-2">
              <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
                सुंदर व सुनियोजित ऍमिनिटीज्
              </h2>

              <ul className="w-full min-w-0 !left-0 !pl-8">
                <li className="!w-full !text-left [overflow-wrap:anywhere]">
                  सुशोभित गार्डन आणि ओपन स्पेस
                </li>
                <li className="!w-full !text-left [overflow-wrap:anywhere]">
                  भव्य मंदिर सोसायटी इव्हेंट किंवा कार्यक्रमासाठी सुसज्ज असे
                  क्लब हाउस
                </li>
                <li className="!w-full !text-left [overflow-wrap:anywhere]">
                  लहान मुलांसाठी दर्जेदार ग्राउंड आणि प्ले एरिया
                </li>
                <li className="!w-full !text-left [overflow-wrap:anywhere]">
                  जेष्ठ नागरिकांसाठी विशेष सुविधा
                </li>
                <li className="!w-full !text-left [overflow-wrap:anywhere]">
                  Fनॅच्युरल व्हेंटिलेशन असलेले उत्तम व आरोग्यदायी वातावरण
                </li>
                <li className="!w-full !text-left [overflow-wrap:anywhere]">
                  भव्य आणि निसर्गरम्य वॉकिंग ट्रॅक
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
      </div>

      {/* Feature 3 */}
      <div className="parent py-6 bg-[var(--accentLight)]">
        <div className="mx-auto w-full max-w-[1000px] px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

          {/* Content - Left side */}
          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center gap-3 order-2 lg:order-1">
            <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
              गृहस्थांसाठी अत्याधुनिक व आरामदायी सुविधा
            </h2>

            <ul className="w-full min-w-0 !left-0 !pl-8 space-y-3">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                भूमिगत पद्धतीने नियमित व अखंडितपणे वीज, सांडपाणी विल्हेवाट,
                पाणी व एलपीजी पुरवठा
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                हायस्पीड WIFI आणि ब्रॉडबँड सुविधा
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                रेनवॉटर हार्वेस्टिंग
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                आपत्ती व्यवस्थापन आणि भूकंपरोधक व्यवस्थेने सुसज्ज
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

          {/* Image - Right side */}
          <div className="w-full min-w-0 order-1 lg:order-2">
            <Image
              src="/feature3.jpg"
              alt="आधुनिक सुविधा"
              width={500}
              height={400}
              className="block w-full h-auto rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>

      {/* Feature 4 */}
      <div className="parent py-4">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8">
          <div className="w-full min-w-0 flex flex-col justify-center items-center">
            <Image
              src="/feature4.jpg"
              alt="आऊटडोअर क्रीडा मैदान"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center gap-2">
            <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
              आऊटडोअर क्रीडा मैदान
            </h2>

            <ul className="w-full min-w-0 !left-0 !pl-8">
              <li className="!w-full !text-left">फुटबॉल</li>
              <li className="!w-full !text-left">कब्बडी</li>
              <li className="!w-full !text-left">लॉन टेनिस</li>
              <li className="!w-full !text-left">बास्केट बॉल</li>
              <li className="!w-full !text-left">जिम्नॅस्टिक्स</li>
              <li className="!w-full !text-left">स्केटिंग</li>
              <li className="!w-full !text-left">वॉली बॉल</li>
              <li className="!w-full !text-left">क्रिकेट</li>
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

      {/* Feature 5 */}
      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse gap-8">
          <div className="w-full min-w-0 flex flex-col justify-center items-center">
            <Image
              src="/feature5.jpg"
              alt="इनडोअर क्रीडा मैदान"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center gap-2">
            <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
              इनडोअर क्रीडा मैदान
            </h2>

            <ul className="w-full min-w-0 !left-0 !pl-8">
              <li className="!w-full !text-left">जिम</li>
              <li className="!w-full !text-left">टेबल टेनिस</li>
              <li className="!w-full !text-left">बॅडमिंटन कोर्ट</li>
              <li className="!w-full !text-left">कॅरम</li>
              <li className="!w-full !text-left">चेस</li>
              <li className="!w-full !text-left">स्नूकर</li>
              <li className="!w-full !text-left">योगा</li>
              <li className="!w-full !text-left">स्विमिंग पूल</li>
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

      {/* Feature 6 */}
      <div className="parent py-4">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-8">
          <div className="w-full min-w-0 flex flex-col justify-center items-center">
            <Image
              src="/feature6.jpg"
              alt="ब्राईट फ्युचर ग्यारंटीड"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center gap-2">
            <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
              ब्राईट फ्युचर ग्यारंटीड
            </h2>

            <ul className="w-full min-w-0 !left-0 !pl-8">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                दर्जेदार शिक्षणासाठी निलंगा शहरातील राष्ट्रीय दर्जाची CBSE
                शाळा
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                अत्याधुनिक व सर्व सुविधांनी सुसज्ज मल्टीस्पेशालिस्ट हॉस्पिटल
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                इलेक्ट्रिक वाहतूक व चार्जिंग स्टेशन
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                सेंट्रल बिसनेस डिस्ट्रिक्ट डेव्हलपमेंट निलंगा शहरातील पहिले
                असे नियोजित सर्वसमावेशक बिसनेस सेन्टर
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

      {/* Feature 7 */}
      <div className="parent py-4 bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row-reverse gap-8">
          <div className="w-full min-w-0 flex flex-col justify-center items-center">
            <Image
              src="/feature7.jpg"
              alt="वाढते शहर, गतिमान अर्थव्यवस्था"
              width={500}
              height={400}
              className="block w-full max-w-[500px] h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="w-full min-w-0 px-3 flex flex-col justify-center items-center gap-2">
            <h2 className="w-full min-w-0 text-2xl font-bold text-center break-words">
              वाढते शहर, गतिमान अर्थव्यवस्था!
            </h2>

            <ul className="w-full min-w-0 !left-0 !pl-8">
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                आर्थिक विकासाच्या नव्या संधीचे सोने करण्यासाठी सर्वोत्तम वेळ
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                भविष्यात अत्यंत वेगाने विकसित होणारे परिसर
              </li>
              <li className="!w-full !text-left [overflow-wrap:anywhere]">
                राष्ट्रीय महामार्गाला लागून असे बिसनेस डिस्ट्रिक्ट
              </li>
              <li className="!w-full !text-left">हेलिपॅड</li>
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
