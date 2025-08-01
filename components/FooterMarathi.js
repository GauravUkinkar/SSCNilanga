import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoCall, IoMailOpenOutline } from "react-icons/io5";

const FooterMarathi = () => {
  const Links = [
    {
      Link: "https://www.facebook.com/NVMSmartCities",
      icon: <FaFacebookF />,
      color: "#1877f2",
    },
    {
      Link: "https://www.instagram.com/nvmsmartcities",
      icon: <FaInstagram />,
      color: "#E4405F",
    },
    {
      Link: "https://www.youtube.com/@NVMSmartCities",
      icon: <FaYoutube />,
      color: "#FF0000",
    },
    {
      Link: "https://twitter.com/NvmSmartCities",
      icon: <FaXTwitter />,
      color: "#000000",
    },
  ];

  return (
    <>
      <div className="parent bg-[#692C27] ">
        <div className="container">
          <div className="flex justify-between items-center py-8   ">
            <div className="flex items-center ">
              <Image
                src={"/logo.png"}
                width={80}
                height={80}
                alt="Smart city logo"
              />
              <h2 className="text-3xl font-bold text-[var(--accent2)]">

                श्री स्वामी समर्थ स्मार्ट सिटी, निलंगा
              </h2>
            </div>
            <div className="flex gap-4">
              {Links.map((item, index) => (
                <Link
                  target="_blank"
                  key={index}
                  href={item.Link}
                  className="flex items-center justify-center border-2 text-xl bg-white aspect-square rounded-full h-[40px]"
                  style={{ borderColor: item.color, color: item.color }}
                >
                  {item.icon}
                </Link>
              ))}
            </div>
          </div>
          <div className="footer-middle ">
            <div className="footer-col">
              <Link
                href={"tel:+917050705078"}
                target="_blank"
                className="flex items-center text-white gap-2 "
              >
                <div className="icon border text-lg aspect-square rounded-full h-[30px] flex items-center justify-center ">
                  <IoCall />
                </div>
                7050705078
              </Link>
              <Link
                href={"mailto:info@smartcitynilanga.com"}
                target="_blank"
                className="flex items-center text-white gap-2"
              >
                <div className="icon border text-lg aspect-square rounded-full h-[30px] flex items-center justify-center ">
                  <IoMailOpenOutline />
                </div>
                info@smartcitynilanga.com
              </Link>
            </div>
            <Link href="https://maps.app.goo.gl/8U4wMYC5hdDzdhTL9" target="_blank" className="flex flex-col footer-col gap-2   ">
              <h2 className="text-xl font-[700] text-white text-center">साईट ऑफिस</h2>
              <h3 className="text-lg font-[700] text-[#f79b1c] text-center" >निलंगा</h3>
              <p className="text-white text-center">श्री स्वामी समर्थ स्मार्ट सिटी निलंगा, लातूर- ४१३५२१</p>
            </Link>




            <Link href="https://maps.app.goo.gl/QuQuMunxpbsLfWV47" target="_blank" className="flex flex-col footer-col gap-2">
              <h2 className="text-xl font-[700] text-white text-center">शाखा कार्यालय</h2>
              <h3 className="text-lg font-[700] text-[#f79b1c] text-center" >लातूर</h3>
              <p className="text-white text-center">ऑफिस नं. ९/१०, ईशान स्क्वेअर,
                बार्शी रिंग रोड, लातूर-४१३५१२</p>
            </Link>




            <div className="flex  footer-col gap-2">
              <Link href="https://maps.app.goo.gl/gBMkN1fby53vQSVE6" target="_blank" className="flex flex-col gap-2">
                <h2 className="text-xl font-[700] text-white text-center">मुख्य कार्यालय</h2>
                <h3 className="text-lg font-[700] text-[#f79b1c] text-center" >पुणे</h3>
                <p className="text-white text-center">१०१६, न्याती इम्प्रेस,
                  विमान नगर, पुणे- ४११०१४</p>
              </Link>



              <Link href="https://nvminfratech.com/" target="_blank" className="flex items-center justify-center p-4 rounded-lg bg-white">
                <Image src={'/nvm logo.png'} alt="NVM Infratech logo" width={186} height={147} /> </Link>
            </div>

          </div>

          <div className="flex items-center justify-between py-4 mt-4 text-xs w-full text-white border-t-1 ">
            <p>©Copyrights reserved</p>
            <p>Terms & Conditions</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default FooterMarathi;
