import "./globals.css";
import Popup from "@/components/popup";
import PopupEn from "@/components/PopupEn";
import FloatingActions from "@/components/FloatingActions";

export const metadata = {
  title: {
    default: "Smart City Nilanga | Latest News & Updates",
    template: "%s | Smart City Nilanga",
  },
  description:
    "Explore Smart City Nilanga for the latest local news, city development updates, government initiatives, public services, events and important information about Nilanga.",
  keywords: [
    "Smart City Nilanga",
    "Nilanga News",
    "Nilanga Latest News",
    "Nilanga Development",
    "Nilanga City Updates",
    "Nilanga Maharashtra",
    "Nilanga Public Services",
    "Nilanga Events",
  ],
  applicationName: "Smart City Nilanga",
  openGraph: {
    title: "Smart City Nilanga | Latest News & Updates",
    description:
      "Stay updated with the latest news, development projects, government initiatives and important updates from Nilanga.",
    url: "https://smartcitynilanga.com/",
    siteName: "Smart City Nilanga",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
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