
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

const products = [
  {
    name: "Premium Almonds",
    description: "Carefully selected almonds for wholesale supply.",
    image: "/images/products/almonds.jpg",
  },
  {
    name: "Cashew Nuts",
    description: "Quality cashews for retailers and food businesses.",
    image: "/images/products/cashews.jpg",
  },
  {
    name: "Premium Dates",
    description: "A selection of dates for different business needs.",
    image: "/images/products/dates.jpg",
  },
];

export default function About() {
  return (
    <>
      <Header />

      <main className="overflow-hidden bg-[#fbf8f0]">

        {/* HERO */}
        <section className="relative bg-[#173d2e] text-white">
          <div className="container grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
            <div>
              <div className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#e0b85c]">
                About ALIF ENTERPRISES
              </div>

              <h1 className="serif max-w-xl text-5xl leading-tight md:text-6xl">
                Building trust through quality and partnership.
              </h1>

              <p className="mt-7 max-w-lg text-sm leading-8 text-white/75 md:text-base">
                Your wholesale partner for quality dry fruits. We aim to make
                sourcing easier for retailers, distributors, sweet shops,
                bakeries, hotels and bulk buyers.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/wholesale"
                  className="btn btn-gold"
                >
                  Explore Products
                </Link>

                <Link
                  href="/contact"
                  className="rounded-full border border-white/40 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#173d2e]"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -bottom-5 -left-5 h-full w-full border border-[#c5a45c]/50" />
              <img
                src="https://andhapansari.com/media/home_banners/Andha_Pansari_Dryfruits.png"
                alt="Fresh premium food ingredients"
                className="relative h-[350px] w-full object-cover shadow-2xl md:h-[470px]"
              />
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="container grid gap-12 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <div className="eyebrow">Who We Are</div>

            <h2 className="serif mt-4 text-4xl leading-tight text-[#173d2e] md:text-5xl">
              A business built around better sourcing.
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#68736b]">
              ALIF ENTERPRISES is a wholesale-focused dry fruits business
              committed to serving businesses with clear product information,
              practical ordering support and transparent quotations.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#68736b]">
              We understand that every business has different requirements.
              Whether you operate a retail shop, bakery, sweet shop,
              restaurant or distribution business, our goal is to help you
              find suitable products for your needs.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2Yj_FawjCnzRF_pOzhhvYpcB9U4oq50Ds7_0odjTvQg&s=10"
              alt="Assorted food ingredients"
              className="h-64 w-full object-cover"
            />
            <img
              src="https://currykart.co.uk/cdn/shop/collections/dry-fruits-and-nuts.png?v=1781872947"
              alt="Premium nuts and dry fruits"
              className="mt-10 h-64 w-full object-cover"
            />
          </div>
        </section>

        {/* VALUES */}
        <section className="bg-[#f0eadc] py-20 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <div className="eyebrow">What Matters To Us</div>

              <h2 className="serif mt-4 text-4xl text-[#173d2e] md:text-5xl">
                Our approach to business
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#68736b]">
                Strong business relationships begin with honest communication
                and a clear understanding of customer requirements.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "Quality Focus",
                  description:
                    "We focus on product details, grades and clear information to help buyers make informed decisions.",
                },
                {
                  number: "02",
                  title: "Transparent Business",
                  description:
                    "We believe in clear quotations, straightforward communication and discussing requirements openly.",
                },
                {
                  number: "03",
                  title: "Business Partnerships",
                  description:
                    "We aim to build dependable relationships with retailers, distributors and bulk purchasing businesses.",
                },
              ].map((item) => (
                <div
                  key={item.number}
                  className="border border-[#d8cdb8] bg-[#fbf8f0] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="serif text-4xl text-[#b18c42]">
                    {item.number}
                  </div>

                  <h3 className="serif mt-7 text-2xl text-[#173d2e]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#68736b]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT RANGE */}
        <section className="container py-20 md:py-28">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="eyebrow">Our Product Range</div>

              <h2 className="serif mt-4 text-4xl text-[#173d2e] md:text-5xl">
                Products for every business need.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#68736b]">
                Explore our dry fruits selection and enquire about grades,
                minimum quantities and wholesale pricing.
              </p>
            </div>

            <Link
              href="/wholesale"
              className="text-sm font-semibold text-[#9a7738] underline underline-offset-4"
            >
              View Full Catalogue →
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {products.map((product) => (
              <div key={product.name} className="group">
                <div className="overflow-hidden bg-[#eee6d7]">
                  <img
                  src={product.image}
                  alt={product.name}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <h3 className="serif mt-5 text-2xl text-[#173d2e]">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#68736b]">
                  {product.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* WHO WE SERVE */}
        <section className="bg-[#173d2e] py-20 text-white md:py-24">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[#e0b85c]">
                Who We Serve
              </div>

              <h2 className="serif mt-4 text-4xl md:text-5xl">
                Supporting businesses of different sizes.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                "Retail Dry Fruit Shops",
                "Wholesalers & Distributors",
                "Sweet Shops & Bakeries",
                "Hotels & Restaurants",
                "Caterers",
                "Food Businesses",
                "Corporate Gifting",
                "Bulk Buyers",
              ].map((buyer) => (
                <div
                  key={buyer}
                  className="border border-white/20 px-4 py-7 text-center text-sm text-white/85 transition hover:border-[#e0b85c] hover:bg-white/5"
                >
                  {buyer}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="container py-20 text-center md:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="eyebrow">Let's Work Together</div>

            <h2 className="serif mt-5 text-4xl leading-tight text-[#173d2e] md:text-5xl">
              Looking for a dependable dry fruits wholesale partner?
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#68736b]">
              Tell us about your business requirements. Our team will help
              you with product information, quantities and wholesale
              quotations.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn btn-gold">
                Get in Touch
              </Link>

              <Link
                href="/wholesale"
                className="rounded-full border border-[#173d2e] px-7 py-3 text-sm font-semibold text-[#173d2e] transition hover:bg-[#173d2e] hover:text-white"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
