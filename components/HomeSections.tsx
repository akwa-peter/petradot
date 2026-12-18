import Image from "next/image";
import Link from "next/link";
import ProductImage from "./ProductImage";
import { ArrowIcon, ButtonLink, Container, Eyebrow, SectionTitle, buttonStyles } from "./ui";
import {
  CONTACT,
  clients,
  heroPosImage,
  hardwareServices,
  laptopTiers,
  posDevices,
  processSteps,
  projects,
  softwareServices,
} from "@/lib/data";

export function Hero() {
  const featured = posDevices[0];
  return (
    <section className="border-b border-line">
      <Container className="flex flex-wrap items-end gap-16 pb-16 pt-16 md:pb-[88px] md:pt-24">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
          <Eyebrow className="text-ink-60">
            Software · Payment hardware · Office devices — Lagos, Nigeria
          </Eyebrow>
          <h1 className="m-0 text-[40px] font-bold leading-[1.04] tracking-[-0.035em] md:text-[64px]">
            We build the software, and supply the devices your business runs on.
          </h1>
          <p className="m-0 max-w-[560px] text-lg leading-relaxed text-ink-80 md:text-[19px]">
            Petradot designs and ships mobile apps and backend systems, and
            supplies certified POS terminals and business laptops to companies
            across Nigeria — one partner from first line of code to the device in
            your staff&apos;s hands.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/contact">
              Start a project
              <ArrowIcon />
            </ButtonLink>
            <ButtonLink href="/products" variant="secondary">
              Buy POS &amp; laptops
            </ButtonLink>
          </div>
        </div>

        <div className="grid min-w-0 flex-[1_1_420px] grid-cols-2 gap-3">
          <Link
            href="/products#pos"
            className="row-span-2 flex min-h-[380px] flex-col justify-between gap-4 rounded-lg bg-stone p-5 text-ink hover:text-ink"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-60">
              In stock · POS
            </span>
            <ProductImage
              src={heroPosImage}
              alt={`${featured.brand} ${featured.model} smart POS terminal`}
              className="aspect-square w-full rounded-md"
            />
            <div>
              <div className="font-semibold">PAX {featured.model}</div>
              <div className="text-sm text-ink-60">Android · 4G · NFC · Printer</div>
            </div>
          </Link>
          <div className="flex min-h-[184px] flex-col justify-between rounded-lg bg-ink p-5 text-white">
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-on-ink-meta">
              Track record
            </span>
            <div>
              <div className="text-[36px] font-bold leading-none tracking-[-0.03em] md:text-[44px]">
                8+ yrs
              </div>
              <div className="pt-1.5 text-sm text-on-ink">
                shipping mobile products for banks, fintechs and health
              </div>
            </div>
          </div>
          <Link
            href="/products#laptops"
            className="flex h-[184px] items-center justify-center rounded-lg bg-stone p-4"
          >
            <ProductImage
              src={laptopTiers[1].image}
              alt="Business laptop"
              kind="laptop"
              className="h-full w-full"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function ClientStrip() {
  return (
    <section id="clients" className="scroll-mt-20 border-b border-line">
      <Container className="flex flex-wrap items-center gap-x-12 gap-y-6 py-10">
        <Eyebrow className="shrink-0 text-ink-60">Active clients</Eyebrow>
        <div className="grid flex-[1_1_600px] grid-cols-2 gap-y-4 md:grid-cols-4">
          {clients.map((c) => (
            <a
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border-l border-line px-5 py-2"
            >
              <div className="text-lg font-bold tracking-[-0.02em]">{c.name}</div>
              <div className="text-[13px] text-ink-60">{c.sector}</div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ServiceRow({ name, detail }: { name: string; detail: string }) {
  return (
    <div className="flex flex-col justify-between gap-1 border-b border-line py-[18px] sm:flex-row sm:gap-4">
      <span className="font-semibold">{name}</span>
      <span className="text-[15px] text-ink-60 sm:text-right">{detail}</span>
    </div>
  );
}

export function ServicesOverview() {
  return (
    <section id="services" className="scroll-mt-20">
      <Container className="py-16 md:pb-24 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
          <div className="flex max-w-[640px] flex-col gap-4">
            <Eyebrow>01 — What we do</Eyebrow>
            <SectionTitle>Software Development &amp; Hardware Supply</SectionTitle>
          </div>
          <p className="m-0 max-w-[400px] text-ink-80">
            We build software products, and supply technology hardware to
            businesses.
          </p>
        </div>
        <div className="flex flex-wrap gap-6">
          <div className="min-w-0 flex-[1_1_520px] border-t-2 border-ink">
            <div className="flex items-baseline justify-between pb-2 pt-5">
              <h3 className="m-0 text-[22px] tracking-[-0.02em]">Software engineering</h3>
              <span className="text-[13px] text-ink-60">
                {softwareServices.length} services
              </span>
            </div>
            {softwareServices.map((s) => (
              <ServiceRow key={s.name} name={s.name} detail={s.short} />
            ))}
          </div>
          <div className="min-w-0 flex-[1_1_520px] border-t-2 border-accent">
            <div className="flex items-baseline justify-between pb-2 pt-5">
              <h3 className="m-0 text-[22px] tracking-[-0.02em]">Business hardware supply</h3>
              <span className="text-[13px] text-ink-60">New</span>
            </div>
            {hardwareServices.map((s) => (
              <ServiceRow key={s.name} name={s.name} detail={s.short} />
            ))}
            <div className="pt-5">
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent hover:text-accent-hover"
              >
                Browse products
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function PosShowcase() {
  return (
    <section className="bg-stone">
      <Container className="py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
          <div className="flex max-w-[640px] flex-col gap-4">
            <Eyebrow>02 — POS terminals</Eyebrow>
            <SectionTitle>Payment terminals for banks, retail and field agents.</SectionTitle>
          </div>
          <Link href="/products#pos" className="border-b border-ink pb-0.5 font-semibold">
            See all {posDevices.length} models + specs
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {posDevices.slice(0, 4).map((d) => (
            <Link
              key={d.model}
              href="/products#pos"
              className="flex flex-col gap-3 rounded-lg bg-white p-5 text-ink hover:text-ink"
            >
              <ProductImage
                src={d.showcaseImage ?? d.image}
                alt={`${d.brand} ${d.model}`}
                className="aspect-square w-full rounded-md"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-60">
                {d.brand}
              </span>
              <span className="text-lg font-bold">{d.model}</span>
              <span className="text-sm text-ink-80 tnum">{d.summary}</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function LaptopsTeaser() {
  return (
    <section>
      <Container className="flex flex-wrap items-center gap-16 py-16 md:py-24">
        <div className="grid aspect-[4/3] min-w-0 flex-[1_1_480px] grid-cols-3 items-center gap-4 rounded-lg bg-stone p-6">
          {laptopTiers.map((t) => (
            <ProductImage
              key={t.name}
              src={t.image}
              alt={`${t.name} tier laptop`}
              kind="laptop"
              className="aspect-square w-full"
            />
          ))}
        </div>
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
          <Eyebrow>03 — Staff laptops</Eyebrow>
          <SectionTitle>Equip your team, set up and be ready on day one.</SectionTitle>
          <p className="m-0 text-[17px] text-ink-80">
            Tell us your headcount and the work they do. We recommend a
            configuration, source the units, install your software and deliver
            them to your office.
          </p>
          <div className="grid grid-cols-3 gap-4 py-2">
            {laptopTiers.map((t) => (
              <div key={t.name} className="border-t border-ink pt-3">
                <div className="font-bold">{t.name}</div>
                <div className="text-sm text-ink-60">{t.tagline}</div>
              </div>
            ))}
          </div>
          <div>
            <ButtonLink href="/products#laptops" variant="ink">
              Get a bulk quote
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-20 border-t border-line">
      <Container className="py-16 md:py-24">
        <div className="flex max-w-[640px] flex-col gap-4 pb-10">
          <Eyebrow>04 — Selected work</Eyebrow>
          <SectionTitle>Completed Mobile Products.</SectionTitle>
        </div>
        <div
          role="region"
          aria-label="Selected work, scroll sideways"
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {projects.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 flex-[0_0_min(360px,82%)] snap-start flex-col gap-4 text-ink hover:text-ink"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-stone">
                <Image
                  src={p.image}
                  alt={`${p.name} app screens`}
                  fill
                  sizes="360px"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex justify-between gap-3">
                <h3 className="m-0 text-xl">{p.name}</h3>
                <span className="rounded border border-tag px-2 py-0.5 text-[13px] text-ink-60">
                  {p.tag}
                </span>
              </div>
              <p className="m-0 text-[15px] text-ink-80">{p.description}</p>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HowWeWork() {
  const stats = [
    { value: "20+", label: "team members" },
    { value: "98%", label: "client retention" },
    { value: "25k+", label: "app downloads" },
  ];
  return (
    <section className="border-t border-line">
      <Container className="py-16 md:py-24">
        <div className="flex flex-wrap justify-between gap-6 pb-10">
          <div className="flex max-w-[560px] flex-col gap-4">
            <Eyebrow>05 — How we work</Eyebrow>
            <SectionTitle>Our Result-Driven Process.</SectionTitle>
          </div>
          <div className="flex flex-wrap gap-10">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-[36px] font-bold tracking-[-0.03em] tnum">{s.value}</div>
                <div className="text-sm text-ink-60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <ol className="m-0 grid list-none grid-cols-2 border-t border-ink p-0 md:grid-cols-3 lg:grid-cols-6">
          {processSteps.map((step, i) => (
            <li
              key={step.name}
              className="flex flex-col gap-2 border-line px-4 pb-6 pt-5 [&:not(:first-child)]:border-l"
            >
              <span className="text-[13px] font-semibold text-accent tnum">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-semibold">{step.name}</span>
              <span className="text-sm text-ink-60">{step.duration}</span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-ink text-white">
      <Container className="flex flex-wrap items-end justify-between gap-10 py-16 md:py-24">
        <div className="flex max-w-[680px] flex-col gap-5">
          <h2 className="m-0 text-[36px] font-bold leading-[1.06] tracking-[-0.035em] md:text-[52px]">
            Need an app, 50 terminals or 30 laptops?
          </h2>
          <p className="m-0 text-lg text-on-ink">
            Tell us what you need. A specialist gets back to you with a clear
            scope or a written quote.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact">Request a quote</ButtonLink>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className={buttonStyles.onInk}>
            Chat on WhatsApp
          </a>
        </div>
      </Container>
    </section>
  );
}
