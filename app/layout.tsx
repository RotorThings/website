import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rotor Things | India's Premier UAV & Drone Components Distributor",
  description: "Rotor Things is India's leading specialized supplier of industrial-grade drone hardware and UAV components, empowering startups, manufacturers, and aerospace R&D labs nationwide.",
  keywords: "Drone parts supplier India, UAV components distributor, Industrial drone hardware India, Aerospace R&D materials, Premium drone electronics, Custom UAV sourcing, Rotor Things Chennai, Pan-India drone manufacturing parts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen flex flex-col bg-black text-white selection:bg-rotor-accent selection:text-black`}>
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
