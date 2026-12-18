import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  DeploymentSupport,
  LaptopTiers,
  PosTerminals,
  ProductsHeader,
  QuoteSection,
  SoftwareServices,
} from "@/components/ProductsSections";

export const metadata: Metadata = {
  title: "Products & services — Petradot",
  description:
    "Custom software, certified POS terminals and staff laptops — quoted, delivered and supported by one team in Lagos, Nigeria.",
};

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main>
        <ProductsHeader />
        <SoftwareServices />
        <PosTerminals />
        <LaptopTiers />
        <DeploymentSupport />
        <QuoteSection />
      </main>
      <Footer compact />
    </>
  );
}
