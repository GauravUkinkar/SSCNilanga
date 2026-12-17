import FooterMarathi from "@/components/FooterMarathi";
import HeaderMarthi from "@/components/HeaderMarathi";
import HomeMarqueeMarathi from "@/components/HomeMarqueeMarathi";
import HomeSliderMarathi from "@/components/HomeSliderMarathi";
import Image from "next/image";


export default function Home() {
  const data = [
    { img: "/residential.jpeg", title: "निवासी" },
    { img: "/commercial.jpeg", title: "व्यावसायिक" },
    { img: "/school.jpeg", title: "शाळा" },
    { img: "/hospital.jpeg", title: "हॉस्पिटल" },
    { img: "/environment.jpeg", title: "पर्यावरण" },
    { img: "/economic.jpeg", title: "आर्थिक विकास" },
  ];

  return (
    <>
      <HeaderMarthi />



      <div className="mt-[90px]"></div>

      <HomeMarqueeMarathi />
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
                width={400}
                height={350}
                className="rounded-xl"
              />

              <h3 className="text-2xl mb-4  mt-1 font-[600] capitalize text-[var(--accent)]">{item.title}</h3>



            </div>
          ))}
        </div>
      </div>
      <FooterMarathi />
    </>
  );
}
