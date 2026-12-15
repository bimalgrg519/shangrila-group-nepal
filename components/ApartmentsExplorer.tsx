"use client";

import { useState } from "react";

import { apartmentTotals, apartmentUnits } from "@/lib/site";

type Category = "All" | "1BHK" | "2BHK" | "3BHK" | "Penthouse";

const categories: Category[] = ["All", "1BHK", "2BHK", "3BHK", "Penthouse"];

function matchesCategory(type: string, category: Category) {
  if (category === "All") return true;
  if (category === "Penthouse") return type.toUpperCase().includes("PENT HOUSE");
  return type.toUpperCase().startsWith(category);
}

type FaqItem = { q: string; a: string };

export function ApartmentsInventory({ faqs }: { faqs: readonly FaqItem[] }) {
  const [category, setCategory] = useState<Category>("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filtered = apartmentUnits.filter((unit) => matchesCategory(unit.type, category));
  const units = filtered.reduce((acc, u) => acc + u.count, 0);
  const sellable = filtered.reduce((acc, u) => acc + u.totalSellableSqFt, 0);

  return (
    <>
      <section id="inventory" className="border-y border-line bg-[#fafaf8] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-bold text-brand sm:text-4xl">
            Apartment types
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted">
            Areas from the architectural schedule. Prices are not listed here.
          </p>

          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter types">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-sm ${
                    active
                      ? "bg-brand text-white"
                      : "border border-line bg-white text-muted hover:text-brand"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-8 overflow-x-auto border border-line bg-white">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line text-muted">
                  <th className="px-5 py-3.5 font-medium">Type</th>
                  <th className="px-5 py-3.5 font-medium">Floors</th>
                  <th className="px-5 py-3.5 font-medium">Area (sq.ft.)</th>
                  <th className="px-5 py-3.5 font-medium">Units</th>
                  <th className="px-5 py-3.5 font-medium">Sellable</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((unit) => (
                  <tr key={unit.type} className="border-b border-line text-brand/90">
                    <td className="px-5 py-3.5 font-semibold">{unit.type}</td>
                    <td className="px-5 py-3.5">{unit.floors}</td>
                    <td className="px-5 py-3.5">{unit.areaSqFt.toLocaleString()}</td>
                    <td className="px-5 py-3.5">{unit.count}</td>
                    <td className="px-5 py-3.5">{unit.totalSellableSqFt.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="font-semibold text-brand">
                  <td className="px-5 py-4" colSpan={3}>
                    {category === "All" ? "Total" : `${category} total`}
                  </td>
                  <td className="px-5 py-4">
                    {category === "All" ? apartmentTotals.units : units}
                  </td>
                  <td className="px-5 py-4">
                    {(category === "All"
                      ? apartmentTotals.sellableSqFt
                      : sellable
                    ).toLocaleString()}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-brand">Questions</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-semibold text-brand">{item.q}</span>
                    <span className="text-muted">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen ? (
                    <p className="pb-5 text-sm leading-relaxed text-muted">{item.a}</p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
