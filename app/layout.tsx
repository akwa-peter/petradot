import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import WhatsAppWidget from "@/components/WhatsAppWidget";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Petradot — Software, POS terminals & business laptops",
  description:
    "Petradot builds mobile apps and backend systems, and supplies certified POS terminals and business laptops to companies across Nigeria.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <WhatsAppWidget />
      </body>
    </html>
  );
}
