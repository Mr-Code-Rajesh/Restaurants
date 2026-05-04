import type { Metadata } from "next";
import { Inter, Outfit, Playfair_Display, Dancing_Script } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import OrderSidebar from "@/components/OrderSidebar";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
});

export const metadata: Metadata = {
  title: "SAFFRON | Fine Dining & Café",
  description: "An extraordinary culinary journey through bold flavours, artisan brews, and unforgettable moments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} ${inter.variable} ${playfair.variable} ${dancing.variable} font-sans antialiased bg-white text-zinc-900`}>
        <Navbar />
        <main>{children}</main>
        <FloatingWhatsApp />
        <OrderSidebar />
      </body>
    </html>
  );
}
