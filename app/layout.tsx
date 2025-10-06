import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "MarketLearn - Master Digital Marketing Skills",
  description: "Grow your startup or career with cutting-edge digital marketing courses. Learn from industry experts and transform your business.",
  keywords: ["marketing courses", "digital marketing", "business courses", "online learning"],
  authors: [{ name: "MarketLearn" }],
  openGraph: {
    title: "MarketLearn - Master Digital Marketing Skills",
    description: "Grow your startup or career with cutting-edge digital marketing courses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-gray-50">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
