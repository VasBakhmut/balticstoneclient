import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Header, Footer } from "@/components/site";
import { site } from "@/lib/content";
import "./globals.css";
const font = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Baltic Stone | Melbourne stonemasons since 1984",
    template: "%s | Baltic Stone",
  },
  description:
    "Custom stone benchtops, bathroom vanities, fireplaces and table tops. Melbourne stonemasons with a factory and showroom in Dandenong.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: site.name,
    images: [
      {
        url: "/images/brighton.jpg",
        width: 768,
        height: 1024,
        alt: "Baltic Stone kitchen stonework in Brighton East",
      },
    ],
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU">
      <body className={font.variable}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

import "./editorial.css";
import "./brand.css";

import "./footer.css";

import "./enquiry.css";
import "./mobile-alignment.css";
