import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { PostHogProvider } from "@/components/PostHogProvider";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  buildOpenGraph,
  organizationJsonLd,
  websiteJsonLd,
  storeJsonLd,
} from "@/lib/seo";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Shopyacu",
    "online shopping Kigali",
    "online store Rwanda",
    "home products Kigali",
    "kitchen appliances Rwanda",
    "pay on delivery Kigali",
    "WhatsApp shopping Rwanda",
    "marketplace Kigali",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: "/" },
  category: "shopping",
  verification: {
    // Drop your Google Search Console token into NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    // to verify the property and submit the sitemap for indexing.
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  manifest: "/manifest.webmanifest",
  icons: {
    // favicon.ico is added by Next.js. Browsers that can draw SVG use the bag of the day.
    icon: [{ url: "/tab-icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Shopyacu" },
  formatDetection: { telephone: true },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...buildOpenGraph({
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    path: "/",
  }),
};

export const viewport: Viewport = {
  themeColor: "#2b2d31",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <JsonLd data={storeJsonLd()} />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-M7CDRBWQL9"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window['ga-disable-G-M7CDRBWQL9'] = location.hostname === 'localhost';
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-M7CDRBWQL9');
          `}
        </Script>
        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  );
}
