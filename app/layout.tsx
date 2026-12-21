import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BubbleBackground from "@/components/BubbleBackground";
import { SiteConfigProvider } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rcwonline.co.za"),
  title: {
    default: "Custom Websites for South African Businesses | RCW",
    template: "%s | RCW",
  },
  description:
    "RCW builds custom websites for local businesses. Pick your budget, see what you get, and launch a site that actually brings in customers.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "RCW",
    title: "Custom Websites for South African Businesses | RCW",
    description:
      "Custom websites for local businesses, with clear pricing and direct support from RCW in Cape Town.",
    url: "https://www.rcwonline.co.za",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@600,700&f[]=satoshi@400,500,700&display=swap"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.rcwonline.co.za/#organization",
                  name: "RCW",
                  url: "https://www.rcwonline.co.za",
                  logo: "https://www.rcwonline.co.za/logox.png",
                  email: "welcome@rcwonline.co.za",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Cape Town",
                    addressCountry: "ZA",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.rcwonline.co.za/#website",
                  name: "RCW",
                  url: "https://www.rcwonline.co.za",
                  publisher: {
                    "@id": "https://www.rcwonline.co.za/#organization",
                  },
                  inLanguage: "en-ZA",
                },
              ],
            }),
          }}
        />
        <BubbleBackground />
        <SiteConfigProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </SiteConfigProvider>
      </body>
    </html>
  );
}
