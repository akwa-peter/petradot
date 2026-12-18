import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ClientStrip,
  CtaBand,
  Hero,
  HowWeWork,
  LaptopsTeaser,
  PosShowcase,
  SelectedWork,
  ServicesOverview,
} from "@/components/HomeSections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ClientStrip />
        <ServicesOverview />
        <PosShowcase />
        <LaptopsTeaser />
        <SelectedWork />
        <HowWeWork />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
