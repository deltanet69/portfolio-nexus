import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScrolling from "@/components/SmoothScrolling";

const instrumentSans = Instrument_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nexus Digital Portfolio",
  description: "Professional Portfolio Website - Redesign",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" data-theme="dark">
      <body
        className={`${instrumentSans.className} bg-gradient-to-b from-[#000000] to-[#303030] text-white min-h-screen`}
      >
        <SmoothScrolling>
          <main className="min-h-screen relative">{children}</main>
        </SmoothScrolling>
      </body>
    </html>
  );
}
