import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { company } from "@/content/company";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "B&BTech LLC | Technology Staffing & Software Development",
    template: "%s | B&BTech LLC",
  },
  description: company.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: company.name,
    title: company.name,
    description: company.description,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: company.name,
    description: company.description,
    images: ["/opengraph-image"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: company.name,
        url: company.url,
        logo: `${company.url}/brand/logo-horizontal.svg`,
      },
      {
        "@type": "ProfessionalService",
        name: company.name,
        url: company.url,
        description: company.description,
        areaServed: "United States",
      },
    ],
  };
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a
          href="#main-content"
          className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-full bg-navy px-4 py-2 text-sm font-bold text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <JsonLd data={structuredData} />
      </body>
    </html>
  );
}
