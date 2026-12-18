"use client";

import { useState } from "react";
import Link from "next/link";
import ProductImage from "./ProductImage";
import { SpecList, buttonStyles } from "./ui";
import { posDevices, type PosCategory } from "@/lib/data";

const filters: ("All" | PosCategory)[] = ["All", "Mobile smart POS", "Countertop"];

const PosCatalog = () => {
  const [category, setCategory] = useState<(typeof filters)[number]>("All");
  const devices =
    category === "All" ? posDevices : posDevices.filter((d) => d.category === category);

  return (
    <>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2 pb-8">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setCategory(f)}
            aria-pressed={f === category}
            className={`min-h-11 cursor-pointer rounded-full border px-4 py-2.5 text-sm font-semibold ${
              f === category
                ? "border-ink bg-ink text-white"
                : "border-line-strong bg-white text-ink hover:border-ink"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {devices.map((d) => (
          <article
            key={d.model}
            className="flex flex-col overflow-hidden rounded-lg border border-line bg-white"
          >
            <div className="relative px-6 pt-6">
              <span className="absolute left-4 top-4 z-10 rounded bg-stone px-2 py-1 text-xs font-semibold text-ink-80">
                {d.category}
              </span>
              <ProductImage
                src={d.image}
                alt={`${d.brand} ${d.model} POS terminal`}
                className="aspect-square w-full rounded-md"
              />
            </div>
            <div className="flex flex-1 flex-col gap-4 px-6 pb-6 pt-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-60">
                  {d.brand}
                </div>
                <h3 className="m-0 mt-0.5 text-[22px] tracking-[-0.02em]">{d.model}</h3>
              </div>
              <SpecList specs={d.specs} className="[&>div:last-child]:border-b-0" />
              <p className="m-0 text-sm text-ink-80">
                <span className="font-semibold text-ink">Best for: </span>
                {d.use}
              </p>
              <Link
                href={`/contact?need=pos&model=${encodeURIComponent(`${d.brand} ${d.model}`)}`}
                className={`${buttonStyles.ink} mt-auto min-h-11 px-4 py-3 text-[15px]`}
              >
                Request quote
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
};

export default PosCatalog;
