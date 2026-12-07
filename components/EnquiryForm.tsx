
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const productOptions = [
  { name: "Almonds", grades: ["Premium", "California", "Mamra", "Other"] },
  { name: "Cashews", grades: ["W180", "W240", "W320", "W400", "Other"] },
  { name: "Raisins", grades: ["Green", "Black", "Golden", "Other"] },
  { name: "Dates", grades: ["Kimia", "Medjool", "Ajwa", "Other"] },
  { name: "Figs", grades: ["Premium", "Natural", "Other"] },
  { name: "Pistachios", grades: ["Salted", "Unsalted", "Kernel", "Other"] },
  { name: "Walnuts", grades: ["Kernels", "In-shell", "Premium", "Other"] },
];

type Selection = {
  grade: string;
  quantity: string;
};

export default function EnquiryForm() {
  const [selected, setSelected] = useState<Record<string, Selection>>({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  function toggleProduct(name: string, checked: boolean) {
    setSelected((previous) => {
      const updated = { ...previous };

      if (checked) {
        updated[name] = {
          grade: productOptions.find((p) => p.name === name)?.grades[0] || "",
          quantity: "5",
        };
      } else {
        delete updated[name];
      }

      return updated;
    });
  }

  function updateProduct(
    name: string,
    field: keyof Selection,
    value: string
  ) {
    setSelected((previous) => ({
      ...previous,
      [name]: {
        ...previous[name],
        [field]: value,
      },
    }));
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("");

    const selectedProducts = Object.entries(selected);

    if (selectedProducts.length === 0) {
      setStatus("Please select at least one product.");
      return;
    }

    if (
      selectedProducts.some(
        ([, details]) =>
          !details.quantity ||
          Number(details.quantity) <= 0 ||
          !Number.isFinite(Number(details.quantity))
      )
    ) {
      setStatus("Please enter a valid quantity for every product.");
      return;
    }

    setBusy(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const productDetails = selectedProducts.map(([name, details]) => ({
      name,
      grade: details.grade,
      quantity: `${details.quantity} kg`,
    }));

    const productsText = productDetails
      .map((p) => `${p.name} (${p.grade}) - ${p.quantity}`)
      .join(", ");

    const quantityText = productDetails
      .map((p) => `${p.name}: ${p.quantity}`)
      .join("; ");

    const data = {
      business_name: String(formData.get("business")),
      contact_name: String(formData.get("name")),
      phone: String(formData.get("phone")),
      city: String(formData.get("city")),
      products: productsText,
      quantity: quantityText,
      message: String(formData.get("message") || ""),
    };

    const number =
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "91XXXXXXXXXX";

    const whatsappMessage = `
Wholesale quotation request
ALIF ENTERPRISES

Business: ${data.business_name}
Contact: ${data.contact_name}
Phone: ${data.phone}
City: ${data.city}

PRODUCT REQUIREMENTS:
${productDetails
  .map(
    (p, index) =>
      `${index + 1}. ${p.name}\nGrade: ${p.grade}\nQuantity: ${p.quantity}`
  )
  .join("\n\n")}

Additional requirements:
${data.message || "Not specified"}

Please share your latest wholesale prices and availability.
    `.trim();

    try {
      if (supabase) {
        const { error } = await supabase
          .from("enquiries")
          .insert(data);

        if (error) {
          console.error("Enquiry save error:", error);
          setStatus(
            "Enquiry could not be saved online. Please contact us through WhatsApp."
          );
          setBusy(false);
          return;
        }
      }

      const whatsappUrl =
        `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage)}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      setStatus("Your quotation request has been prepared successfully.");
      form.reset();
      setSelected({});
    } catch (error) {
      console.error("Enquiry error:", error);
      setStatus("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-6">

      <div>
        <h3 className="serif text-2xl text-[#173d2e]">
          Build Your Wholesale Quotation
        </h3>
        <p className="mt-2 text-sm text-[#68736b]">
          Select multiple products, choose grades and enter your required quantities.
        </p>
      </div>

      {/* Product selection */}
      <div>
        <label className="mb-3 block text-sm font-semibold text-[#173d2e]">
          Select products *
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          {productOptions.map((product) => {
            const isSelected = Boolean(selected[product.name]);

            return (
              <label
                key={product.name}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                  isSelected
                    ? "border-[#a1844b] bg-[#fbf6ea]"
                    : "border-[#e5dfd2] bg-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={(e) =>
                    toggleProduct(product.name, e.target.checked)
                  }
                  className="h-4 w-4 accent-[#173d2e]"
                />

                <span className="text-sm font-medium text-[#173d2e]">
                  {product.name}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Grade and quantity */}
      {Object.keys(selected).length > 0 && (
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-[#173d2e]">
            Product grades and quantities
          </h4>

          {Object.entries(selected).map(([name, details]) => {
            const product = productOptions.find(
              (p) => p.name === name
            );

            return (
              <div
                key={name}
                className="rounded-xl border border-[#e5dfd2] bg-white p-4"
              >
                <h5 className="mb-3 font-semibold text-[#173d2e]">
                  {name}
                </h5>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Grade
                    </label>

                    <select
                      className="field"
                      value={details.grade}
                      onChange={(e) =>
                        updateProduct(name, "grade", e.target.value)
                      }
                    >
                      {product?.grades.map((grade) => (
                        <option key={grade} value={grade}>
                          {grade}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Quantity (KG)
                    </label>

                    <input
                      className="field"
                      type="number"
                      min="0.1"
                      step="0.1"
                      required
                      value={details.quantity}
                      onChange={(e) =>
                        updateProduct(name, "quantity", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Business information */}
      <div>
        <h4 className="mb-3 text-sm font-semibold text-[#173d2e]">
          Your business details
        </h4>

        <div className="space-y-4">
          <input
            required
            name="business"
            className="field"
            placeholder="Business / shop name *"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              name="name"
              className="field"
              placeholder="Contact person *"
            />

            <input
              required
              name="phone"
              type="tel"
              className="field"
              placeholder="Phone / WhatsApp *"
            />
          </div>

          <input
            required
            name="city"
            className="field"
            placeholder="City *"
          />

          <textarea
            name="message"
            rows={3}
            className="field"
            placeholder="Additional requirements, packaging, delivery location, GST invoice..."
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={busy}
        className="btn btn-gold w-full disabled:opacity-60"
      >
        {busy
          ? "Preparing quotation..."
          : "Generate Wholesale Quotation"}
      </button>

      {status && (
        <p className="text-sm text-[#2e6a45]">
          {status}
        </p>
      )}

      <p className="text-[11px] leading-5 text-[#7a817b]">
        Your enquiry details will be used to respond to your wholesale quotation request.
      </p>
    </form>
  );
}
