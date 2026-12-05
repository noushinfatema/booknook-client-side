import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { Suspense } from "react";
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
  description:
    "Your cozy neighborhood digital library to share, discover, and borrow books.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="booknook">
      <body
        className={`${inter.variable} ${merriweather.variable} font-sans min-h-screen flex flex-col bg-base-100 text-base-content`}
      >
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#FFFFFF",
              color: "#1A1A1A",
              border: "1px solid #E5E4E0",
              borderRadius: "9999px",
              padding: "12px 20px",
              fontSize: "14px",
              fontWeight: 500,
            },
          }}
        />
        <Suspense
          fallback={
            <div className="h-20 bg-base-100 border-b border-base-300" />
          }
        >
          <Navbar />
        </Suspense>
        <main className="grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
