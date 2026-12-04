import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const merriweather = Merriweather({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-merriweather",
});

export const metadata: Metadata = {
  title: "BookNook | Home",
  description: "Your cozy neighborhood digital library to share, discover, and borrow books.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="booknook">
      <body className={`${inter.variable} ${merriweather.variable} font-sans min-h-screen flex flex-col bg-base-100 text-base-content`}>
        <Navbar />
        <main className="grow">
          {children}</main>
        <Footer />
      </body>
    </html>
  );
}