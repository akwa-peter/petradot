"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Container, Eyebrow, inputStyles, labelStyles } from "./ui";
import { CONTACT } from "@/lib/data";
import { sendQuoteRequest } from "@/lib/quote";

const kinds = [
  {
    id: "software",
    label: "Software",
    sub: "App, backend, MVP",
    qty: "Budget range (₦)",
    qtyHint: "Optional",
    detail: "What are you building, who is it for, and when do you need it?",
  },
  {
    id: "pos",
    label: "POS terminals",
    sub: "Smart, countertop, mPOS",
    qty: "Number of terminals",
    qtyHint: "e.g. 50",
    detail: "Preferred brands or models, acquiring bank, payment app, timeline…",
  },
  {
    id: "batteries",
    label: "POS batteries",
    sub: "Replacement, accessories",
    qty: "Number of batteries",
    qtyHint: "e.g. 50",
    detail: "Acquiring bank, payment app, timeline…",
  },
  {
    id: "laptops",
    label: "Staff laptops",
    sub: "Bulk office devices",
    qty: "Number of laptops",
    qtyHint: "e.g. 30",
    detail: "Roles using them, preferred brand, software to install, timeline…",
  },
];

const contactRows = [
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref },
  { label: "WhatsApp", value: "Start a chat", href: CONTACT.whatsapp },
  { label: "Office", value: CONTACT.city },
];

const nextSteps = [
  "A specialist reviews your request and calls to confirm details.",
  "You get a written quote or project scope with timelines.",
  "We deliver, configure and support — devices or software.",
];

// The static export prerenders without a query string, so remount once the
// real search params are known to pick up ?need=, ?model= and ?tier=.
const Contact = () => {
  const params = useSearchParams();
  return <ContactForm key={params.toString()} params={params} />;
};

const ContactForm = ({ params }: { params: URLSearchParams }) => {
  const [kindId, setKindId] = useState(
    kinds.some((k) => k.id === params.get("need")) ? params.get("need")! : "pos",
  );
  const kind = kinds.find((k) => k.id === kindId)!;

  const preset = [params.get("model"), params.get("tier") && `${params.get("tier")} tier`]
    .filter(Boolean)
    .join(", ");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "");
    sendQuoteRequest(`Quote request: ${kind.label} — ${get("company")}`, {
      Need: kind.label,
      Company: get("company"),
      Name: get("name"),
      Email: get("email"),
      Phone: get("phone"),
      [kind.qty]: get("quantity"),
      "Delivery city": get("city"),
      Details: get("details"),
      "NDA requested": data.get("nda") ? "Yes" : "",
    });
  };

  return (
    <Container className="flex flex-wrap gap-20 pb-28 pt-12 md:pt-20">
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-10">
        <div className="flex flex-col gap-5">
          <Eyebrow>Contact &amp; quotes</Eyebrow>
          <h1 className="m-0 text-[40px] font-bold leading-[1.04] tracking-[-0.035em] md:text-[60px]">
            Let&apos;s scope it.
          </h1>
          <p className="m-0 text-lg text-ink-80">
            A software build, a POS rollout or laptops for a new team — contact us now.
          </p>
        </div>

        <div className="flex flex-col border-t border-ink">
          {contactRows.map((row) => {
            const content = (
              <>
                <span className="text-ink-60">{row.label}</span>
                <span className="text-right font-semibold">{row.value}</span>
              </>
            );
            const className =
              "flex min-h-11 justify-between gap-4 border-b border-line py-[18px]";
            return row.href ? (
              <a key={row.label} href={row.href} className={className}>
                {content}
              </a>
            ) : (
              <div key={row.label} className={className}>
                {content}
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-5 rounded-lg bg-stone p-7">
          <h2 className="m-0 text-lg">What happens next</h2>
          <ol className="m-0 flex list-none flex-col gap-4 p-0">
            {nextSteps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-ink text-[13px] font-semibold text-white">
                  {i + 1}
                </span>
                <span className="text-[15px]">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex min-w-0 flex-[1.4_1_520px] flex-col gap-6 rounded-lg border border-line p-6 sm:p-10"
      >
        <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
          <legend className="pb-2.5 text-sm font-semibold">What do you need?</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {kinds.map((k) => {
              const active = k.id === kind.id;
              return (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => setKindId(k.id)}
                  aria-pressed={active}
                  className={`flex min-h-16 cursor-pointer flex-col gap-0.5 rounded-md border px-4 py-3.5 text-left ${
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-line-strong bg-white text-ink hover:border-ink"
                  }`}
                >
                  <span className="text-[15px] font-semibold">{k.label}</span>
                  <span className="text-[13px] opacity-80">{k.sub}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className={labelStyles}>
            Company name
            <input name="company" type="text" required className={inputStyles} />
          </label>
          <label className={labelStyles}>
            Your name
            <input name="name" type="text" required autoComplete="name" className={inputStyles} />
          </label>
          <label className={labelStyles}>
            Work email
            <input name="email" type="email" required autoComplete="email" className={inputStyles} />
          </label>
          <label className={labelStyles}>
            Phone
            <input name="phone" type="tel" placeholder="+234" autoComplete="tel" className={inputStyles} />
          </label>
          <label className={labelStyles}>
            {kind.qty}
            <input
              name="quantity"
              type={kind.id === "software" ? "text" : "number"}
              min={kind.id === "software" ? undefined : 1}
              placeholder={kind.qtyHint}
              className={inputStyles}
            />
          </label>
          <label className={labelStyles}>
            Delivery city
            <input name="city" type="text" placeholder="e.g. Lagos" className={inputStyles} />
          </label>
        </div>

        <label className={labelStyles}>
          Tell us more
          <textarea
            name="details"
            rows={5}
            required
            defaultValue={preset ? `Interested in: ${preset}\n` : undefined}
            placeholder={kind.detail}
            className={`${inputStyles} h-auto resize-y py-3`}
          />
        </label>

        <label className="flex items-start gap-2.5 text-sm text-ink-80">
          <input name="nda" type="checkbox" className="mt-0.5 h-[18px] w-[18px] accent-ink" />
          Send me an NDA before we discuss details
        </label>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <span className="text-[13px] text-ink-60">
            We only use your details to respond to this request.
          </span>
          <button
            type="submit"
            className="min-h-12 cursor-pointer rounded-md bg-accent px-7 py-3.5 font-semibold text-white hover:bg-accent-hover"
          >
            Send request
          </button>
        </div>
      </form>
    </Container>
  );
};

export default Contact;
