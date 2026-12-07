
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type P = {
  id?: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  grade: string;
  moq_kg: number;
  indicative_price: number | null;
  image_url: string;
  featured: boolean;
  active: boolean;
};

type Enquiry = {
  id: string;
  business_name: string;
  contact_name: string;
  phone: string;
  city: string;
  products: string;
  quantity: string;
  message: string;
  created_at: string;
  status: string;
  admin_notes: string;
};

const empty: P = {
  name: "",
  slug: "",
  category: "Almonds",
  description: "",
  grade: "",
  moq_kg: 5,
  indicative_price: null,
  image_url: "",
  featured: false,
  active: true,
};

const statuses = ["New", "Contacted", "Quoted", "Completed"];

export default function Admin() {
  const [session, setSession] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [items, setItems] = useState<P[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [form, setForm] = useState<P>(empty);
  const [msg, setMsg] = useState("Loading...");
  const [activeTab, setActiveTab] = useState<
    "products" | "enquiries" | "analytics"
  >("products");
  const [filter, setFilter] = useState("All");
  const [savingId, setSavingId] = useState("");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  async function load() {
    if (!supabase) {
      setMsg("Configure Supabase environment variables first.");
      return;
    }

    const { data } = await supabase.auth.getSession();
    setSession(!!data.session);

    if (data.session) {
      const { data: rows, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) setMsg(error.message);
      else setItems((rows || []) as P[]);

      const { data: enquiryRows, error: enquiryError } = await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (enquiryError) {
        setMsg("Could not load enquiries: " + enquiryError.message);
      } else {
        const records = (enquiryRows || []) as Enquiry[];
        setEnquiries(records);
        setNoteDrafts(
          Object.fromEntries(
            records.map((item) => [item.id, item.admin_notes || ""])
          )
        );
        setMsg("");
      }
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMsg(error.message);
      return;
    }

    await load();
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;

    const payload = {
      ...form,
      slug:
        form.slug ||
        form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    };

    const { error } = form.id
      ? await supabase.from("products").update(payload).eq("id", form.id)
      : await supabase.from("products").insert(payload);

    setMsg(error?.message || "Product saved.");

    if (!error) {
      setForm(empty);
    }

    await load();
  }

  async function removeProduct(id?: string) {
    if (!supabase || !id || !confirm("Delete this product?")) return;

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) setMsg(error.message);
    else setMsg("Product deleted.");

    await load();
  }

  async function updateStatus(id: string, status: string) {
    if (!supabase) return;

    setSavingId(id);

    const { error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id);

    setMsg(error ? error.message : "Enquiry status updated.");

    if (!error) {
      setEnquiries((old) =>
        old.map((item) =>
          item.id === id ? { ...item, status } : item
        )
      );
    }

    setSavingId("");
  }

  async function saveNotes(id: string) {
    if (!supabase) return;

    setSavingId(id);
    const notes = noteDrafts[id] || "";

    const { error } = await supabase
      .from("enquiries")
      .update({ admin_notes: notes })
      .eq("id", id);

    setMsg(error ? error.message : "Admin notes saved.");

    if (!error) {
      setEnquiries((old) =>
        old.map((item) =>
          item.id === id ? { ...item, admin_notes: notes } : item
        )
      );
    }

    setSavingId("");
  }

  async function removeEnquiry(id: string) {
    if (!supabase || !confirm("Permanently delete this enquiry?")) return;

    const { error } = await supabase
      .from("enquiries")
      .delete()
      .eq("id", id);

    if (error) {
      setMsg(error.message);
      return;
    }

    setEnquiries((old) => old.filter((item) => item.id !== id));
    setMsg("Enquiry deleted.");
  }

  async function logout() {
    await supabase?.auth.signOut();
    setSession(false);
  }

  const now = new Date();

  const thisMonth = enquiries.filter((e) => {
    const date = new Date(e.created_at);
    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  });

  const completedCount = enquiries.filter(
    (e) => e.status === "Completed"
  ).length;

  const conversionRate = enquiries.length
    ? Math.round((completedCount / enquiries.length) * 100)
    : 0;

  const productNames = [
    "Almonds",
    "Cashews",
    "Raisins",
    "Dates",
    "Figs",
    "Pistachios",
    "Walnuts",
  ];

  const popularProducts = productNames
    .map((name) => ({
      name,
      count: enquiries.filter((e) =>
        (e.products || "").toLowerCase().includes(name.toLowerCase())
      ).length,
    }))
    .sort((a, b) => b.count - a.count);

  const monthlyData = Array.from({ length: 6 }, (_, i) => {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - 5 + i,
      1
    );

    const count = enquiries.filter((e) => {
      const created = new Date(e.created_at);
      return (
        created.getMonth() === date.getMonth() &&
        created.getFullYear() === date.getFullYear()
      );
    }).length;

    return {
      label: date.toLocaleString("en-IN", { month: "short" }),
      count,
    };
  });

  const maxMonthly = Math.max(
    1,
    ...monthlyData.map((m) => m.count)
  );

  const maxProduct = Math.max(
    1,
    ...popularProducts.map((p) => p.count)
  );

  const visibleEnquiries = enquiries.filter(
    (item) =>
      filter === "All" || (item.status || "New") === filter
  );

  const counts = {
    All: enquiries.length,
    New: enquiries.filter((e) => (e.status || "New") === "New").length,
    Contacted: enquiries.filter((e) => e.status === "Contacted").length,
    Quoted: enquiries.filter((e) => e.status === "Quoted").length,
    Completed: enquiries.filter((e) => e.status === "Completed").length,
  };

  if (!session) {
    return (
      <main className="min-h-screen bg-[#f7f4ec] p-6">
        <div className="card mx-auto mt-20 max-w-md p-8">
          <div className="eyebrow">ALIF ENTERPRISES</div>

          <h1 className="serif mt-3 text-3xl text-[#173d2e]">
            Admin sign in
          </h1>

          <p className="my-4 text-sm text-[#68736b]">
            Sign in with an authorized Supabase admin account.
          </p>

          <form onSubmit={login} className="space-y-3">
            <input
              className="field"
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              className="field"
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="btn btn-gold w-full">
              Sign in
            </button>
          </form>

          <p className="mt-3 text-xs text-[#68736b]">{msg}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f4ec] py-10">
      <div className="container">

        {/* Dashboard heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="eyebrow">Management</div>
            <h1 className="serif text-4xl text-[#173d2e]">
              Admin dashboard
            </h1>
          </div>

          <button onClick={logout} className="btn border border-[#173d2e]">
            Sign out
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-5 py-3 text-sm font-semibold ${
              activeTab === "products"
                ? "bg-[#173d2e] text-white"
                : "border border-[#173d2e] text-[#173d2e]"
            }`}
          >
            Products ({items.length})
          </button>

          <button
            onClick={() => setActiveTab("analytics")}
            className={`px-5 py-3 text-sm font-semibold ${
              activeTab === "analytics"
                ? "bg-[#173d2e] text-white"
                : "border border-[#173d2e] text-[#173d2e]"
            }`}
          >
            Business Analytics
          </button>

          <button
            onClick={() => setActiveTab("enquiries")}
            className={`px-5 py-3 text-sm font-semibold ${
              activeTab === "enquiries"
                ? "bg-[#173d2e] text-white"
                : "border border-[#173d2e] text-[#173d2e]"
            }`}
          >
            Customer Enquiries ({enquiries.length})
          </button>

          <button
            onClick={load}
            className="border border-[#a1844b] px-5 py-3 text-sm text-[#173d2e]"
          >
            Refresh
          </button>
        </div>

        <p className="my-4 text-xs text-[#68736b]">{msg}</p>

        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <div className="mt-6 grid gap-8 lg:grid-cols-[380px_1fr]">

            {/* Product form */}
            <form onSubmit={save} className="card h-fit space-y-3 p-6">
              <h2 className="serif text-2xl text-[#173d2e]">
                {form.id ? "Edit product" : "Add product"}
              </h2>

              {(
                ["name", "slug", "category", "grade", "image_url"] as const
              ).map((k) => (
                <input
                  key={k}
                  className="field"
                  placeholder={k}
                  value={form[k]}
                  onChange={(e) =>
                    setForm({ ...form, [k]: e.target.value })
                  }
                />
              ))}

              {/* LIVE PRODUCT IMAGE PREVIEW */}
              <div className="rounded-lg border border-[#e5dfd2] bg-white p-3">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#68736b]">
                  Product Image Preview
                </p>

                {form.image_url.trim() ? (
                  <img
                    key={form.image_url}
                    src={form.image_url.trim()}
                    alt="Product preview"
                    className="h-48 w-full rounded-md object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center rounded-md bg-[#f7f4ec] text-sm text-[#68736b]">
                    Paste an image URL to preview
                  </div>
                )}
              </div>

              <textarea
                className="field"
                placeholder="Description"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />

              <label className="block text-xs">
                Minimum order (kg)
                <input
                  className="field mt-1"
                  type="number"
                  value={form.moq_kg}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      moq_kg: Number(e.target.value),
                    })
                  }
                />
              </label>

              <label className="block text-xs">
                Indicative price per kg (optional)
                <input
                  className="field mt-1"
                  type="number"
                  value={form.indicative_price ?? ""}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      indicative_price: e.target.value
                        ? Number(e.target.value)
                        : null,
                    })
                  }
                />
              </label>

              <label className="flex gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      featured: e.target.checked,
                    })
                  }
                />
                Featured product
              </label>

              <label className="flex gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      active: e.target.checked,
                    })
                  }
                />
                Visible on website
              </label>

              <button className="btn btn-gold w-full">
                Save product
              </button>

              <button
                type="button"
                onClick={() => setForm(empty)}
                className="w-full text-xs underline"
              >
                Clear form
              </button>
            </form>

            {/* Product list */}
            <section className="space-y-3">
              <h2 className="serif text-2xl text-[#173d2e]">
                Products ({items.length})
              </h2>

              {items.map((p) => (
                <div
                  key={p.id}
                  className="card flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <b>{p.name}</b>
                    <p className="text-xs text-[#68736b]">
                      {p.category} · MOQ {p.moq_kg} kg ·{" "}
                      {p.active ? "Visible" : "Hidden"}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      className="border px-3 py-2 text-xs"
                      onClick={() => setForm(p)}
                    >
                      Edit
                    </button>

                    <button
                      className="border border-red-200 px-3 py-2 text-xs text-red-700"
                      onClick={() => removeProduct(p.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </section>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {activeTab === "enquiries" && (
          <section className="mt-6 space-y-5">
            <div>
              <h2 className="serif text-3xl text-[#173d2e]">
                Enquiry management
              </h2>
              <p className="text-sm text-[#68736b]">
                Track wholesale customers and manage follow-ups.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {(["All", ...statuses] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`card p-4 text-left ${
                    filter === status ? "border-2 border-[#a1844b]" : ""
                  }`}
                >
                  <p className="text-xs text-[#68736b]">{status}</p>
                  <p className="serif mt-1 text-2xl text-[#173d2e]">
                  {counts[status as keyof typeof counts] ?? 0}
                  </p>
                </button>
              ))}
            </div>

            {visibleEnquiries.length === 0 ? (
              <div className="card p-8 text-center text-sm text-[#68736b]">
                No enquiries in this category.
              </div>
            ) : (
              visibleEnquiries.map((enquiry) => (
                <article key={enquiry.id} className="card space-y-5 p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="serif text-2xl text-[#173d2e]">
                        {enquiry.business_name}
                      </h3>
                      <p className="text-sm text-[#68736b]">
                        {enquiry.contact_name} · {enquiry.city}
                      </p>
                      <p className="mt-1 text-xs text-[#68736b]">
                        {new Date(enquiry.created_at).toLocaleString()}
                      </p>
                    </div>

                    <button
                      onClick={() => removeEnquiry(enquiry.id)}
                      className="border border-red-200 px-3 py-2 text-xs text-red-700"
                    >
                      Delete enquiry
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-[#68736b]">
                        Phone / WhatsApp
                      </p>
                      <p className="font-semibold">{enquiry.phone}</p>
                      <a
                        className="mt-1 inline-block text-sm text-[#2e6a45] underline"
                        href={`https://wa.me/${enquiry.phone.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Contact customer on WhatsApp
                      </a>
                    </div>

                    <div>
                      <p className="text-xs text-[#68736b]">Quantity</p>
                      <p className="font-semibold">{enquiry.quantity}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-[#68736b]">
                      Products requested
                    </p>
                    <p className="whitespace-pre-wrap text-sm">
                      {enquiry.products}
                    </p>
                  </div>

                  {enquiry.message && (
                    <div>
                      <p className="text-xs text-[#68736b]">
                        Customer requirements
                      </p>
                      <p className="whitespace-pre-wrap text-sm">
                        {enquiry.message}
                      </p>
                    </div>
                  )}

                  <div className="border-t border-[#e8e1d3] pt-4">
                    <label className="mb-2 block text-xs font-semibold text-[#173d2e]">
                      Enquiry status
                    </label>

                    <select
                      className="field"
                      value={enquiry.status || "New"}
                      disabled={savingId === enquiry.id}
                      onChange={(e) =>
                        updateStatus(enquiry.id, e.target.value)
                      }
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[#173d2e]">
                      Private admin notes
                    </label>

                    <textarea
                      className="field"
                      rows={3}
                      placeholder="Record customer discussion, quoted rate, follow-up date..."
                      value={noteDrafts[enquiry.id] ?? ""}
                      onChange={(e) =>
                        setNoteDrafts({
                          ...noteDrafts,
                          [enquiry.id]: e.target.value,
                        })
                      }
                    />

                    <button
                      onClick={() => saveNotes(enquiry.id)}
                      disabled={savingId === enquiry.id}
                      className="btn btn-gold mt-2 disabled:opacity-60"
                    >
                      {savingId === enquiry.id
                        ? "Saving..."
                        : "Save admin notes"}
                    </button>
                  </div>
                </article>
              ))
            )}
          </section>
        )}

        {/* ANALYTICS TAB */}
        {activeTab === "analytics" && (
          <section className="mt-6 space-y-8">
            <div>
              <div className="eyebrow">Business performance</div>
              <h2 className="serif text-3xl text-[#173d2e]">
                ALIF ENTERPRISES Analytics
              </h2>
              <p className="mt-2 text-sm text-[#68736b]">
                Business overview based on your saved customer enquiries.
              </p>
            </div>

            {/* Summary cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Total Enquiries",
                  value: enquiries.length,
                },
                {
                  label: "This Month",
                  value: thisMonth.length,
                },
                {
                  label: "Completed",
                  value: completedCount,
                },
                {
                  label: "Conversion Rate",
                  value: `${conversionRate}%`,
                },
              ].map((stat) => (
                <div key={stat.label} className="card p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#68736b]">
                    {stat.label}
                  </p>
                  <p className="serif mt-3 text-4xl text-[#173d2e]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Monthly chart */}
            <div className="card p-6">
              <h3 className="serif text-2xl text-[#173d2e]">
                Monthly Enquiries
              </h3>
              <p className="mb-8 mt-1 text-xs text-[#68736b]">
                Enquiries received over the last six months
              </p>

              <div className="flex h-56 items-end justify-around gap-3 border-b border-[#e8e1d3] pb-2">
                {monthlyData.map((month, index) => (
                  <div
                    key={`${month.label}-${index}`}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="text-xs font-semibold text-[#173d2e]">
                      {month.count}
                    </span>

                    <div
                      className="w-full max-w-12 rounded-t bg-[#a1844b]"
                      style={{
                        height: `${Math.max(
                          month.count > 0 ? 5 : 0,
                          (month.count / maxMonthly) * 100
                        )}%`,
                      }}
                    />

                    <span className="text-xs text-[#68736b]">
                      {month.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular products */}
            <div className="card p-6">
              <h3 className="serif text-2xl text-[#173d2e]">
                Most Requested Products
              </h3>
              <p className="mb-6 mt-1 text-xs text-[#68736b]">
                Number of enquiries mentioning each product
              </p>

              <div className="space-y-5">
                {popularProducts.map((product) => (
                  <div key={product.name}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-[#173d2e]">
                        {product.name}
                      </span>
                      <span className="text-[#68736b]">
                        {product.count} enquiries
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#eee8dc]">
                      <div
                        className="h-full rounded-full bg-[#a1844b]"
                        style={{
                          width: `${(product.count / maxProduct) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#68736b]">
              Analytics are calculated from enquiry records currently stored
              in Supabase. Product counts represent enquiries mentioning each
              product, not units sold.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
