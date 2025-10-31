import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Expenzo 💸",
  description: "Expense tracker built with Next.js, MySQL, and Firebase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-dvh flex flex-col bg-gradient-to-b from-zinc-50 to-white text-[18px] sm:text-[19px]`}
      >
        <Navbar />
        <main className="container mx-auto px-4 flex-1 w-full max-w-6xl py-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
