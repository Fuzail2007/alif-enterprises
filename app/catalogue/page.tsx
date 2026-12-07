
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Product = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  grade: string | null;
  moq_kg: number | null;
  image_url: string | null;
  indicative_price: number | null;
  unit: string | null;
  active: boolean;
};

const imageMap: Record<string, string> = {
  almonds: "/images/products/almonds.jpg",
  cashews: "/images/products/cashews.jpg",
  raisins: "/images/products/raisins.jpg",
  dates: "/images/products/dates.jpg",
  figs: "/images/products/figs.jpg",
  pistachios: "/images/products/pistachios.jpg",
  walnuts: "/images/products/walnuts.jpg",
};

export default function CataloguePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      if (!supabase) {
        setError("Supabase is not configured.");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("active", true)
        .order("featured", { ascending: false })
        .order("name");

      if (error) {
        setError(error.message);
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    }

    loadProducts();
  }, []);

  return (
    <main className="min-h-screen bg-[#fbf6ea] px-5 py-12 text-[#173d2e]">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a1844b]">
            ALIF ENTERPRISES
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            Wholesale Product Catalogue
          </h1>

          <p className="mt-3 text-sm text-[#68736b]">
            Premium dry fruits for wholesalers and bulk buyers.
          </p>

          <button
            onClick={() => window.print()}
            className="mt-6 bg-[#173d2e] px-6 py-3 text-sm font-semibold text-white"
          >
            Download Catalogue PDF
          </button>
        </header>

        {loading ? (
          <p className="py-12 text-center">Loading products...</p>
        ) : error ? (
          <p className="py-12 text-center text-red-600">{error}</p>
        ) : products.length === 0 ? (
          <p className="py-12 text-center">
            No active products available.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const name = product.name.toLowerCase().trim();

const localImage =
  name.includes("almond") ? imageMap.almonds :
  name.includes("cashew") ? imageMap.cashews :
  name.includes("raisin") ? imageMap.raisins :
  name.includes("date") ? imageMap.dates :
  name.includes("fig") ? imageMap.figs :
  name.includes("pistachio") ? imageMap.pistachios :
  name.includes("walnut") ? imageMap.walnuts :
  "";

const image = product.image_url?.trim() || localImage;

              return (
                <article
                  key={product.id}
                  className="overflow-hidden border border-[#e5dcc9] bg-white"
                >
                  {image ? (
                    <img
                      src={image}
                      alt={product.name}
                      className="h-52 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-52 items-center justify-center bg-[#eee7d8] text-sm">
                      ALIF ENTERPRISES
                    </div>
                  )}

                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#a1844b]">
                      {product.category}
                    </p>

                    <h2 className="mt-2 text-xl font-bold">
                      {product.name}
                    </h2>

                    {product.description && (
                      <p className="mt-2 text-sm text-[#68736b]">
                        {product.description}
                      </p>
                    )}

                    <div className="mt-4 space-y-2 border-t border-[#eee7d8] pt-4 text-sm">
                      <p>
                        <strong>Grade:</strong>{" "}
                        {product.grade || "On request"}
                      </p>

                      <p>
                        <strong>Minimum Order:</strong>{" "}
                        {product.moq_kg
                          ? `${product.moq_kg} kg`
                          : "On request"}
                      </p>

                      <p>
                        <strong>Indicative Price:</strong>{" "}
                        {product.indicative_price != null
                          ? `₹${product.indicative_price} / ${product.unit || "kg"}`
                          : "Request today's price"}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <footer className="mt-12 border-t border-[#d9cfbb] pt-6 text-center text-xs text-[#68736b]">
          Prices are indicative and subject to confirmation. Contact
          ALIF ENTERPRISES for current wholesale rates.
        </footer>
      </div>

      <style jsx global>{`
        @media print {
          button {
            display: none !important;
          }

          body {
            background: white !important;
          }

          article {
            break-inside: avoid;
          }
        }
      `}</style>
    </main>
  );
}
