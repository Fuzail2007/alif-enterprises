import Link from "next/link";
export default function Footer(){return <footer className="bg-[#102d22] py-12 text-white"><div className="container grid gap-8 md:grid-cols-3">
  <div><div className="serif text-2xl tracking-wider text-[#d6b875]">ALIF ENTERPRISES</div><p className="mt-3 max-w-sm text-sm leading-7 text-white/65">A wholesale-focused dry fruits partner for retailers, food businesses, caterers and bulk buyers.</p></div>
  <div><div className="eyebrow">Explore</div><div className="mt-4 grid gap-3 text-sm text-white/75"><Link href="/#products">Products</Link><Link href="/wholesale">Wholesale enquiries</Link><Link href="/about">About us</Link><Link href="/contact">Contact</Link></div></div>
  <div><div className="eyebrow">Business enquiries</div><p className="mt-4 text-sm leading-7 text-white/65">For current rates, minimum quantities and availability, contact our team directly.</p></div>
</div><div className="container mt-10 border-t border-white/10 pt-5 text-xs text-white/40">© {new Date().getFullYear()} ALIF ENTERPRISES. All rights reserved.</div></footer>}
