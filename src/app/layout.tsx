import type { Metadata } from "next";
import "./globals.css";
import { cinzel } from "@/lib/font";
import { CartProvider, WishlistProvider } from "@/lib/cart-context";
import { LanguageProvider } from "@/lib/i18n/language-provider";

export const metadata: Metadata = {
  title: {
    default: "REAL-DOLL - Beyond Flesh. Designed by You | Luxury Bespoke Companions",
    template: "%s | REAL-DOLL",
  },
  description: "Discover the pinnacle of lifelike artistry with REAL-DOLL. Premium luxury silicone and TPE companion dolls, haute lingerie, and intimate essentials. Medical-grade materials, discreet worldwide shipping.",
  keywords: ["luxury sex doll", "silicone companion doll", "TPE doll", "premium lingerie", "adult toys", "lifelike doll", "real doll", "bespoke companion"],
  metadataBase: new URL("https://real-doll.net"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://real-doll.net",
    siteName: "REAL-DOLL",
    title: "REAL-DOLL - Beyond Flesh. Designed by You",
    description: "Discover the pinnacle of lifelike artistry. Premium luxury silicone and TPE companion dolls, haute lingerie, and intimate essentials.",
    images: [{ url: "https://real-doll.net/og.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "REAL-DOLL - Beyond Flesh. Designed by You",
    description: "Premium luxury companion dolls, lingerie, and intimate essentials.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://real-doll.net",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cinzel.variable}>
      <head>
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Store",
              name: "REAL-DOLL",
              description: "Luxury bespoke companion dolls, premium lingerie, and intimate toys.",
              url: "https://real-doll.net",
              logo: "https://real-doll.net/logo.png",
            }),
          }}
        />
      </head>
      <body className="bg-black text-white antialiased">
        <CartProvider>
          <WishlistProvider>
            <LanguageProvider>
              {children}
            </LanguageProvider>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
