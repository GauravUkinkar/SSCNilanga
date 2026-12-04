import "./globals.css";
import Popup from "@/components/popup";
import PopupEn from "@/components/PopupEn";
import FloatingActions from "@/components/FloatingActions";

export const metadata = {
  title: "SSCNilanga",
  description: "Smart City Nilanga",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Popup />
        <PopupEn />

        {children}

        <FloatingActions />
      </body>
    </html>
  );
}