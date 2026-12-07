
"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, ArrowUpRight, Package } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Product } from "@/lib/types";

const categoryImages: Record<string, string> = {
  almonds:
    "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=900",
  cashews:
    "https://images.unsplash.com/photo-1563412885-139e4045e1ee?w=900",
  raisins:
    "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?w=900",
  pistachios:
    "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=900",
  walnuts:
    "https://images.unsplash.com/photo-1574570160034-5b1f1b8b5c6d?w=900",
  dates:
    "https://images.unsplash.com/photo-1604495772376-9657f0035eb5?w=900",
  figs:
    "https://images.unsplash.com/photo-1604495772376-9657f0035eb5?w=900",
};

function getCategoryImage(category: string) {
  const key = category.toLowerCase();

  if (key.includes("cashew")) return categoryImages.cashews;
  if (key.includes("raisin") || key.includes("resin"))
    return categoryImages.raisins;
  if (key.includes("almond")) return categoryImages.almonds;
  if (key.includes("pistachio")) return categoryImages.pistachios;
  if (key.includes("walnut")) return categoryImages.walnuts;
  if (key.includes("date")) return categoryImages.dates;
  if (key.includes("fig")) return categoryImages.figs;

  return "";
}

const fallback: Product[] = [
  {
    id: "1",
    name: "Premium Almonds",
    slug: "premium-almonds",
    category: "Almonds",
    description:
      "Selected almonds for retailers, sweet makers and food-service buyers.",
    grade: "Premium",
    moq_kg: 5,
    image_url: categoryImages.almonds,
    indicative_price: null,
    unit: "kg",
    featured: true,
    active: true,
  },
  {
    id: "2",
    name: "Whole Cashews",
    slug: "whole-cashews",
    category: "Cashews",
    description:
      "Carefully selected cashews. Ask for available grades and current rates.",
    grade: "W320 / W240",
    moq_kg: 5,
    image_url: categoryImages.cashews,
    indicative_price: null,
    unit: "kg",
    featured: true,
    active: true,
  },
  {
    id: "3",
    name: "Premium Raisins",
    slug: "premium-raisins",
    category: "Raisins",
    description:
      "Bulk raisins for retail counters, bakeries and food businesses.",
    grade: "Selected",
    moq_kg: 5,
    image_url: categoryImages.raisins,
    indicative_price: null,
    unit: "kg",
    featured: true,
    active: true,
  },
  {
    id: "4",
    name: "Pistachios",
    slug: "pistachios",
    category: "Pistachios",
    description:
      "Wholesale pistachio supply. Contact us for origin, grade and availability.",
    grade: "Premium",
    moq_kg: 5,
    image_url: categoryImages.pistachios,
    indicative_price: null,
    unit: "kg",
    featured: false,
    active: true,
  },
  {
    id: "5",
    name: "Walnuts",
    slug: "walnuts",
    category: "Walnuts",
    description:
      "Bulk walnut kernels and in-shell options subject to availability.",
    grade: "Selected",
    moq_kg: 5,
    image_url: categoryImages.walnuts,
    indicative_price: null,
    unit: "kg",
    featured: false,
    active: true,
  },
  {
    id: "6",
    name: "Dates & Figs",
    slug: "dates-figs",
    category: "Dates & Figs",
    description:
      "Wholesale dates and dried figs for shops, gifting and food service.",
    grade: "Multiple varieties",
    moq_kg: 5,
    image_url: categoryImages.dates,
    indicative_price: null,
    unit: "kg",
    featured: false,
    active: true,
  },
];

const wa = (p: Product) =>
  `https://wa.me/${
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "91XXXXXXXXXX"
  }?text=${encodeURIComponent(
    `Hello ALIF ENTERPRISES, I want a wholesale quotation for ${p.name}. Please share today's rate, available grades and MOQ.`
  )}`;

export default function ProductCatalogue() {
  const [products, setProducts] = useState<Product[]>(fallback);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    if (!supabase) return;

    supabase
      .from("products")
      .select("*")
      .eq("active", true)
      .order("featured", { ascending: false })
      .then(({ data, error }) => {
  console.log("WHOLESALE PRODUCTS:", data);
  console.log("SUPABASE ERROR:", error);

  if (!error && data) {
    setProducts(data as Product[]);
  }
});
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category))),
  ];

  const visible = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === "All" || p.category === category) &&
          (p.name + " " + p.category)
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [products, category, query]
  );

  return (
    <section id="products" className="py-20">
      <div className="container">
        {/* Heading and search */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="eyebrow">Our wholesale catalogue</div>

            <h2 className="serif mt-3 text-4xl text-[#173d2e] md:text-5xl">
              Quality for every business
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#68736b]">
              Explore our range and request current bulk rates. Availability,
              grades and pricing are confirmed directly with our team.
            </p>
          </div>

          <div className="relative w-full md:max-w-sm">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a1844b]"
              size={19}
            />

            <input
              type="text"
              className="w-full rounded-full border border-[#d9d2c4] bg-white py-3.5 pl-12 pr-5 text-sm text-[#173d2e] shadow-sm outline-none transition focus:border-[#a1844b] focus:ring-2 focus:ring-[#a1844b]/20"
              placeholder="Search almonds, cashews, dates..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Category filters */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-wider transition ${
                category === c
                  ? "border-[#173d2e] bg-[#173d2e] text-white"
                  : "border-[#d9d2c4] text-[#59665d] hover:border-[#a1844b]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Products */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => {
            const category = p.category.toLowerCase();

const localImage =
  category.includes("almond")
    ? "/images/products/almonds.jpg"
    : category.includes("cashew")
    ? "/images/products/cashews.jpg"
    : category.includes("raisin")
    ? "/images/products/raisins.jpg"
    : category.includes("date")
    ? "/images/products/dates.jpg"
    : category.includes("fig")
    ? "/images/products/figs.jpg"
    : category.includes("pistachio")
    ? "/images/products/pistachios.jpg"
    : category.includes("walnut")
    ? "/images/products/walnuts.jpg"
    : "";

const image = p.image_url?.trim() || localImage;

            return (
              <article
                key={p.id}
                className="group card overflow-hidden transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#eee9dd]">
                  {image && (
                    <img
                      src={image}
                      alt={p.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      onError={(e) => {
                        const img = e.currentTarget;
                        const fallbackImage = getCategoryImage(p.category);

                        if (
                          fallbackImage &&
                          img.dataset.fallbackTried !== "true"
                        ) {
                          img.dataset.fallbackTried = "true";
                          img.src = fallbackImage;
                        } else {
                          img.style.display = "none";

                          const placeholder =
                            img.parentElement?.querySelector(
                              "[data-image-fallback]"
                            ) as HTMLElement | null;

                          if (placeholder) {
                            placeholder.style.display = "flex";
                          }
                        }
                      }}
                    />
                  )}

                  <div
                    data-image-fallback
                    className="absolute inset-0 flex h-full flex-col items-center justify-center gap-3 text-[#8a967f]"
                    style={{ display: image ? "none" : "flex" }}
                  >
                    <Package size={42} strokeWidth={1.2} />
                    <span className="text-xs uppercase tracking-widest">
                      {p.category}
                    </span>
                  </div>

                  <span className="absolute left-4 top-4 bg-[#173d2e] px-3 py-1 text-[10px] uppercase tracking-widest text-white">
                    Wholesale
                    </span>
                    {p.featured && (
                      <span className="absolute right-4 top-4 bg-[#e0a526] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#173d2e] shadow-sm">
                        ★ Featured
                        </span>
                      )}
                </div>
                {/* Product details */}
                <div className="p-5">
                  <div className="text-[10px] uppercase tracking-[.18em] text-[#a1844b]">
                    {p.category} {p.grade ? `· ${p.grade}` : ""}
                  </div>

                  <h3 className="serif mt-2 text-2xl text-[#173d2e]">
                    {p.name}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-sm leading-6 text-[#68736b]">
                    {p.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#eee9dd] pt-4">
                    <div>
                      <span className="block text-xs text-[#68736b]">
                        MOQ: {p.moq_kg} kg
                      </span>

                      {p.indicative_price !== null && (
                        <span className="mt-1 block text-sm font-semibold text-[#173d2e]">
                          Indicative: ₹
                          {Number(p.indicative_price).toLocaleString("en-IN")}{" "}
                          / kg
                        </span>
                      )}
                    </div>

                    <a
                      href={wa(p)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#173d2e] hover:text-[#a1844b]"
                    >
                      Request rate <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Empty search result */}
        {visible.length === 0 && (
          <p className="py-12 text-center text-sm text-[#68736b]">
            No products match your search.
          </p>
        )}
      </div>
    </section>
  );
}
