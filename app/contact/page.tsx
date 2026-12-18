import { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact & quotes — Petradot",
  description:
    "Request a quote for a software build, POS terminals or staff laptops.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <Suspense>
          <Contact />
        </Suspense>
      </main>
      <Footer compact />
    </>
  );
}
