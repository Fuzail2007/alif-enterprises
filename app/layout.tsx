
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ALIF ENTERPRISES | Premium Dry Fruits Wholesale",
    template: "%s | ALIF ENTERPRISES",
  },

  description:
    "ALIF ENTERPRISES offers premium dry fruits wholesale, bulk supply, competitive wholesale rates and business enquiries for retailers, distributors, sweet shops and food businesses.",

  applicationName: "ALIF ENTERPRISES",

  keywords: [
    "ALIF ENTERPRISES",
    "dry fruits wholesale",
    "premium dry fruits supplier",
    "bulk dry fruits",
    "wholesale almonds",
    "wholesale cashews",
    "wholesale raisins",
    "wholesale dates",
    "dry fruits distributor",
    "dry fruits bulk supplier India",
  ],

  openGraph: {
    title: "ALIF ENTERPRISES | Premium Dry Fruits Wholesale",
    description:
      "Your wholesale partner for premium dry fruits. Explore products and request bulk quotations.",
    siteName: "ALIF ENTERPRISES",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
