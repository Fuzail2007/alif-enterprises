
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Contact() {
  const rawNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "91XXXXXXXXXX";

  // Remove +, spaces, brackets and hyphens
  const whatsappNumber = rawNumber.replace(/\D/g, "");

  const message =
    "Hello ALIF ENTERPRISES, I have a wholesale enquiry.";

  const wa = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <>
      <Header />

      <main className="py-24">
        <div className="container max-w-3xl">
          <div className="eyebrow">Contact our team</div>

          <h1 className="serif mt-4 text-5xl text-[#173d2e]">
            Let's discuss your bulk requirements.
          </h1>

          <p className="mt-5 text-sm leading-7 text-[#68736b]">
            For today's wholesale rates, product grades,
            minimum order quantities and supply enquiries,
            contact us directly.
          </p>

          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold mt-8 inline-flex items-center"
          >
            Start WhatsApp Enquiry
          </a>

          <p className="mt-8 text-xs text-[#7a817b]">
            For wholesale enquiries, please contact our team
            directly through WhatsApp.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
