import Link from "next/link";
import PosCatalog from "./PosCatalog";
import ProductImage from "./ProductImage";
import QuickQuoteForm from "./QuickQuoteForm";
import { Container, Eyebrow, SpecList, buttonStyles } from "./ui";
import {
  CONTACT,
  laptopTiers,
  otherManufacturers,
  posTypes,
  softwareServices,
  supportServices,
} from "@/lib/data";

const sectionNav = [
  { label: "01 Software", href: "#software" },
  { label: "02 POS terminals", href: "#pos" },
  { label: "03 Staff laptops", href: "#laptops" },
  { label: "04 Deployment & support", href: "#support" },
  { label: "05 Get a quote", href: "#quote" },
];

const h2 = "m-0 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[40px]";

export function ProductsHeader() {
  return (
    <section className="border-b border-line">
      <Container className="pt-12 md:pt-16">
        <p className="m-0 mb-6 text-sm text-ink-60">
          <Link href="/" className="text-ink-60">
            Home
          </Link>{" "}
          / Products &amp; services
        </p>
        <div className="flex flex-wrap items-end justify-between gap-8 pb-12">
          <h1 className="m-0 max-w-[720px] text-[40px] font-bold leading-[1.04] tracking-[-0.035em] md:text-[64px]">
            Products &amp; services
          </h1>
          <p className="m-0 max-w-[440px] text-[17px] text-ink-80">
            Custom software for your product, certified POS terminals for your
            payments, POS batteries, and laptops for your staff — quoted, delivered and
            supported by one team.
          </p>
        </div>
        <nav aria-label="Sections" className="-mx-5 flex overflow-x-auto px-5 text-[15px] font-semibold sm:mx-0 sm:flex-wrap sm:px-0">
          {sectionNav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              className={`flex min-h-11 shrink-0 items-center py-4 hover:text-accent ${
                i === 0 ? "pr-6" : "px-6"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </Container>
    </section>
  );
}

export function SoftwareServices() {
  return (
    <section id="software" className="scroll-mt-20">
      <Container className="flex flex-wrap gap-12 py-16 md:py-[88px]">
        <div className="flex flex-[1_1_320px] flex-col gap-4">
          <Eyebrow>01 — Software</Eyebrow>
          <h2 className={h2}>Engineering services</h2>
          <p className="m-0 text-ink-80">
            For startups, SMEs and enterprises turning an idea into a working
            product.
          </p>
          <div>
            <Link href="/contact?need=software" className="border-b border-ink pb-0.5 font-semibold">
              Discuss a project
            </Link>
          </div>
        </div>
        <div className="grid min-w-0 flex-[2_1_640px] grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2">
          {softwareServices.map((s, i) => (
            <div key={s.name} className="flex flex-col gap-2.5 bg-white p-7">
              <span className="text-[13px] text-ink-60 tnum">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="m-0 text-[19px]">{s.name}</h3>
              <p className="m-0 text-[15px] text-ink-80">{s.long}</p>
            </div>
          ))}
          <div className="flex flex-col gap-2.5 bg-stone p-7">
            <span className="text-[13px] font-semibold text-accent">+</span>
            <h3 className="m-0 text-[19px]">POS app development</h3>
            <p className="m-0 text-[15px] text-ink-80">
              Custom Android payment and business apps for the terminals below.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function PosTerminals() {
  return (
    <section id="pos" className="scroll-mt-20 bg-stone">
      <Container className="py-16 md:py-[88px]">
        <div className="flex max-w-[680px] flex-col gap-4 pb-8">
          <Eyebrow>02 — POS terminals</Eyebrow>
          <h2 className={h2}>
            Payment terminals from the brands Nigerian acquirers already certify.
          </h2>
        </div>

        <PosCatalog />

        <p className="m-0 mt-5 max-w-[820px] text-[13px] text-ink-60">
          Specifications vary by hardware revision, regional version and
          configuration. Every unit is checked for compatibility, PCI PTS / EMV
          certification and acquiring-bank approval before deployment. Images are
          illustrative.
        </p>

        <div className="flex flex-wrap gap-8 pt-16">
          <div className="min-w-0 flex-[1_1_520px]">
            <h3 className="m-0 mb-4 text-xl">Also available</h3>
            <div className="overflow-x-auto rounded-lg border border-line bg-white">
              <table className="w-full min-w-[480px] border-collapse text-sm">
                <thead>
                  <tr className="text-left text-ink-60">
                    {["Manufacturer", "Models", "Use"].map((h) => (
                      <th key={h} className="border-b border-line px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {otherManufacturers.map((m) => (
                    <tr key={m.name} className="border-b border-line-soft last:border-b-0">
                      <td className="px-4 py-3 font-semibold">{m.name}</td>
                      <td className="px-4 py-3">{m.models}</td>
                      <td className="px-4 py-3 text-ink-80">{m.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_400px]">
            <h3 className="m-0 mb-4 text-xl">Which type do you need?</h3>
            <div className="flex flex-col gap-px overflow-hidden rounded-lg border border-line bg-line">
              {posTypes.map((t) => (
                <div key={t.name} className="bg-white px-5 py-4">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-ink-80">{t.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function LaptopTiers() {
  return (
    <section id="laptops" className="scroll-mt-20">
      <Container className="py-16 md:py-[88px]">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
          <div className="flex max-w-[680px] flex-col gap-4">
            <Eyebrow>03 — Staff laptops</Eyebrow>
            <h2 className={h2}>Laptops for office work, bought in bulk and set up for you.</h2>
          </div>
          <p className="m-0 max-w-[380px] text-ink-80">
            Pick a tier per role. We source the brand you prefer, install your
            software and deliver to your office.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {laptopTiers.map((t) => (
            <article
              key={t.name}
              className={`flex flex-col overflow-hidden rounded-lg ${
                t.featured ? "border-2 border-ink" : "border border-line"
              }`}
            >
              <div className="bg-stone p-6">
                <ProductImage
                  src={t.image}
                  alt={`${t.name} tier laptop`}
                  kind="laptop"
                  className="aspect-[16/10] w-full"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="m-0 text-[22px]">{t.name}</h3>
                    {t.featured && (
                      <span className="rounded bg-ink px-2 py-1 text-xs font-semibold text-white">
                        Most requested
                      </span>
                    )}
                  </div>
                  <p className="m-0 mt-1 text-sm text-ink-80">{t.roles}</p>
                </div>
                <SpecList specs={t.specs} />
                <Link
                  href={`/contact?need=laptops&tier=${t.name}`}
                  className={`${t.featured ? buttonStyles.ink : buttonStyles.secondary} mt-auto min-h-11 px-4 py-3 text-[15px]`}
                >
                  Quote this tier
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="m-0 mt-5 text-[13px] text-ink-60">
          Recommended configurations. Brand, OS and exact model are confirmed in
          your quote. Volume pricing on request.
        </p>
      </Container>
    </section>
  );
}

export function DeploymentSupport() {
  return (
    <section id="support" className="scroll-mt-20 bg-ink text-white">
      <Container className="py-16 md:py-[88px]">
        <div className="flex max-w-[680px] flex-col gap-4 pb-12">
          <Eyebrow className="text-accent-on-ink">04 — Deployment &amp; support</Eyebrow>
          <h2 className={h2}>We don&apos;t just drop off boxes.</h2>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {supportServices.map((s) => (
            <div key={s.name} className="flex flex-col gap-2 border-t border-ink-rule-strong pt-5">
              <h3 className="m-0 text-lg">{s.name}</h3>
              <p className="m-0 text-[15px] text-on-ink">{s.detail}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function QuoteSection() {
  return (
    <section id="quote" className="scroll-mt-20">
      <Container className="flex flex-wrap gap-16 py-16 md:py-[88px]">
        <div className="flex flex-[1_1_360px] flex-col gap-4">
          <Eyebrow>05 — Get a quote</Eyebrow>
          <h2 className={h2}>Tell us what your company needs.</h2>
          <p className="m-0 text-ink-80">
            We reply with available models, a delivery timeline and a written
            quote.
          </p>
          <div className="flex flex-col gap-2 pt-4 text-[15px]">
            <a href={`mailto:${CONTACT.email}`} className="font-semibold hover:text-accent">
              {CONTACT.email}
            </a>
            <a href={CONTACT.phoneHref} className="font-semibold hover:text-accent">
              {CONTACT.phone}
            </a>
          </div>
        </div>
        <QuickQuoteForm />
      </Container>
    </section>
  );
}
