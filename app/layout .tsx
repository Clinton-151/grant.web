import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";
import { Navbar, Footer } from "@/components/site";
import { site } from "@/lib/content";

const serif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} | Grant Writing & Funding Consultancy`,
    template: `%s | ${site.brand}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.brand,
    title: `${site.brand} | Grant Writing & Funding Consultancy`,
    description: site.description,
    images: [{ url: site.portrait }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} | Grant Writing & Funding Consultancy`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#172B3A",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.brand,
  description: site.description,
  url: site.url,
  email: site.email,
  founder: { "@type": "Person", name: site.owner },
  serviceType: [
    "Grant writing",
    "Grant research",
    "Funding strategy",
    "Proposal development",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}