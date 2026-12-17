"use client";
import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarthi from "@/components/HeaderMarathi";
import LangaugeToggle from "@/components/LangaugeToggle";
import Image from "next/image";
import React from "react";

const About = () => {
  return (
    <>
      <HeaderMarthi />

      <LangaugeToggle addr="/about-en" />

      <div className="mt-[60px]"></div>

      <div className="parent py-4">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row gap-6">
          <div className="w-full flex flex-col justify-center items-center">
            <Image
              src="/about1.jpg"
              alt="About"
              width={500}
              height={400}
              className="rounded-2xl object-cover"
            />
          </div>

          <div className="w-full flex flex-col justify-center items-center text-center">
            <p className="content-p !text-center">
              ‘श्री. स्वामी समर्थ स्मार्ट सिटी – निलंगा’ ही ग्रामीण भागातील
              भारतातील पहिली नियोजित स्मार्ट सिटी आहे. भारतातील विकसनशील शहरे
              आणि ग्रामीण शहरांमध्ये राहणाऱ्या लोकांच्या जीवनात बदल घडवून
              आणण्यासाठी शाश्वत, सुरक्षित आणि स्मार्ट शहरे विकसित करण्यात
              अग्रेसर असलेल्या मेसर्स एनव्हीएम इन्फ्राटेक प्रायव्हेट
              लिमिटेडद्वारे विकसित केली जाणारी ही एकात्मिक टाऊनशिप आहे.
            </p>
          </div>
        </div>
      </div>

      <div className="parent py-4   bg-[var(--accentLight)]">
        <div className="container !max-w-[1000px] flex lg:flex-row-reverse flex-col ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image
              src="/about2.jpg"
              alt="About"
              width={500}
              height={400}
              className="rounded-2xl object-cover"
            />
          </div>
          <div className="w-full flex flex-col justify-center items-center">
            <p className="content-p !text-center">
              तब्बल ५० एकरहून अधिक जागेवर साकारत असलेली ‘‘श्रीस्वामी समर्थ
              स्मार्ट सिटी – निलंगा’. लातूर जिल्ह्यातील निलंगा शहर बस
              स्थानकापासून अंदाजे ५ किमी अंतरावर व राष्ट्रीय महामार्ग NH 752K
              च्या अगदीजवळ असलेल्या हाय ग्रोथ कॉरिडॉरमध्ये उभारली जात आहे <br />
              सुनियोजित शहर रचना, नियमित वीज व स्वच्छ पाण्याचा पुरवठा, सांडपाणी
              व्यवस्थापन, हायस्पीड इंटरनेट आणि ब्रॉडबँड अक्सेस, सुरक्षेसह जागतिक
              दर्जाच्या पायाभूत सुविधा आणि सर्व सोयीसुविधांनी युक्त निवासी,
              व्यावसायिक तसेच औद्योगिक गुंतवणुकीसाठी हे एका आदर्श असे स्थान असून
              आपल्या भविष्यातील विकासाला सुनिश्चित करणारी सुवर्णसंधी आहे
            </p>
          </div>
        </div>
      </div>

      <div className="parent py-4 ">
        <div className="container !max-w-[1000px] flex flex-col lg:flex-row ">
          <div className="w-full flex flex-col justify-center items-center">
            <Image
              src="/about3.jpg"
              alt="About"
              width={500}
              height={400}
              className="rounded-2xl object-cover"
            />
          </div>
          <div className="w-full flex flex-col justify-center items-center">
            <p className="content-p !text-center">
              निसर्गरम्य वातावरणात आणि प्रकृतीच्या कुशीत वसलेले हे शहर येथील
              नागरिकांना व त्यांच्या कुटुंबियांना पर्यावरणपूरक तसेच उच्चदर्जाची
              जीवनशैली जगण्याची संधी देते
              <br />
              याचबरोबर हे शहर स्थानिक आणि राष्ट्रीय अर्थव्यवस्थेला गती देणाऱ्या
              व्यावसायिक उपक्रमांमध्ये सहभागी होण्यासाठी एक उत्कृष्ट व्यासपीठ
              प्रदान करेल. ज्यातून रोजगार आणि उद्योजकतेसाठी भरपूर संधी उपलब्ध
              होऊन, या क्षेत्राचा सर्वांगीण विकासचे ग्रोथ इंजिन म्हणून हे शहर
              भविष्यात कार्य करेल
            </p>
          </div>
        </div>
      </div>

      <FooterMarathi />
    </>
  );
};

export default About;
