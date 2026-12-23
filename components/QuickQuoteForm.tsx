"use client";

import type { FormEvent } from "react";
import { inputStyles, labelStyles } from "./ui";
import { sendQuoteRequest } from "@/lib/quote";

const QuickQuoteForm = () => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "");
    sendQuoteRequest(`Quote request: ${get("need")} — ${get("company")}`, {
      Company: get("company"),
      Name: get("name"),
      Email: get("email"),
      Phone: get("phone"),
      Need: get("need"),
      Quantity: get("quantity"),
      Details: get("details"),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid min-w-0 flex-[2_1_560px] grid-cols-1 gap-5 sm:grid-cols-2"
    >
      <label className={labelStyles}>
        Company name
        <input name="company" type="text" required placeholder="e.g. Heirs Technologies" className={inputStyles} />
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
        I need
        <select name="need" className={`${inputStyles} px-3`}>
          <option>POS terminals</option>
          <option>POS batteries</option>
          <option>Staff laptops</option>
          <option>POS + laptops</option>
          <option>Software project</option>
        </select>
      </label>
      <label className={labelStyles}>
        Quantity
        <input name="quantity" type="number" min={1} placeholder="e.g. 25" className={inputStyles} />
      </label>
      <label className={`${labelStyles} sm:col-span-2`}>
        Details
        <textarea
          name="details"
          rows={4}
          placeholder="Preferred models, acquiring bank, delivery city, timeline…"
          className={`${inputStyles} h-auto resize-y py-3`}
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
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
  );
};

export default QuickQuoteForm;
