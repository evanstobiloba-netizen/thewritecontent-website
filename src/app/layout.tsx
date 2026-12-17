import type { Metadata } from "next";
import { Poppins, Cormorant_Garamond, Geist_Mono } from "next/font/google";
import "./globals.css";
import { WhatsappFloat } from "@/components/sites/digiket/whatsapp-float";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Write Content | Growth Marketing Partner",
  description:
    "We partner with ambitious small businesses to turn content into a predictable, qualified pipeline — through content marketing, SEO, paid amplification, and execution.",
  icons: {
    icon: "/sites/digiket/twc/logo-white-small.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${cormorant.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-poppins)] text-[#374151] bg-white">
        {children}
        <WhatsappFloat />
      </body>
    </html>
  );
}
