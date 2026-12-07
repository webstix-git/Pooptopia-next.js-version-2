import type { Metadata } from "next";
import { DM_Sans, Hanken_Grotesk, Outfit, Titan_One } from "next/font/google";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { Header } from "@/components/Header";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
});

const titan = Titan_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-titan",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Dog Poop Pickup & Dog Waste Removal in Kenosha, WI | Pooptopia",
  description:
    "Family-operated dog poop pickup and dog waste removal in Kenosha, WI. Two-person teams, in-person estimates, and a recap and photo after every visit.",
  verification: {
    google: "BZI5XDg8oJt__0ejHCI7B2huO39kqG8Wjp2NBbjQd2Y",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${hanken.variable} ${titan.variable} ${dmSans.variable} ${outfit.variable}`}
    >
      <body>
        <Header />
        {children}
        <Footer />
        <BackToTop />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
