import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Athenaeum Museum of Art & History",
  description:
    "Explore world-class collections, groundbreaking exhibitions, and inspiring events at the Athenaeum Museum of Art & History in New York City.",
  keywords: "museum, art, history, exhibitions, collections, New York",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#f8f5ef] text-[#2d2d2d]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
