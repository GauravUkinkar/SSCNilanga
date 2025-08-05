import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarthi from "@/components/HeaderMarathi";
import HomeMarquee from "@/components/HomeMarquee";
import HomeSliderMarathi from "@/components/HomeSliderMarathi";
import LangaugeToggle from "@/components/LangaugeToggle";
import Image from "next/image";


export default function Home() {
  const data = [
    { img: "/residential.jpg", title: "निवासी" },
    { img: "/commercial.jpg", title: "व्यावसायिक" },
    { img: "/school.jpg", title: "शाळा" },
    { img: "/hospital.jpg", title: "हॉस्पिटल" },
    { img: "/environment.jpg", title: "पर्यावरण" },
    { img: "/economic.jpg", title: "आर्थिक विकास" },
  ];

  return (
    <>
      <HeaderMarthi />



      <LangaugeToggle addr="/home-en" />
      <div className="mt-[80px]"></div>

      <HomeMarquee />
      <HomeSliderMarathi />


      <div className="parent min-h-[600px] mt-8 ">
        <div className="container grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 ">
          {data.map((item, index) => (
            <div
              key={index}
              className=" flex flex-col items-center justify-center  "
            >

              <Image
                src={item.img}
                alt={item.title}
                width={300}
                height={250}
              />

              <h3 className="mb-4  mt-1 font-[600] capitalize text-[var(--accent)]">{item.title}</h3>



            </div>
          ))}
        </div>
      </div>
      <FooterMarathi />
    </>
  );
}
