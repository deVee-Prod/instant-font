import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ToolHeader } from "./components/ToolHeader";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://instant-font.devee-music.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Instant Font — Free Instagram & TikTok Aesthetic Font Generator | deVee",
  description:
    "Generate aesthetic copy-and-paste Unicode fonts for Instagram bios, TikTok captions, Spotify profiles, and release posts. Live grid preview, favorites, 100% free.",
  keywords: [
    "instagram font generator",
    "tiktok fonts copy paste",
    "aesthetic unicode fonts",
    "stylish text generator",
    "bio fonts for artists",
    "deVee tools",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Instant Font by deVee",
    title: "Instant Font — Free Aesthetic Font Generator for Instagram & TikTok",
    description:
      "Type once, preview across dozens of stylish Unicode fonts live, and tap to copy for Instagram, TikTok, and artist bios.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Instant Font by deVee" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Instant Font — Aesthetic Unicode Font Generator",
    description: "One-tap copy & paste stylish fonts for Instagram, TikTok, and artist profiles.",
    images: ["/twitter-image.png"],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Fonts",
    statusBarStyle: "black-translucent",
  },
  icons: [
    { rel: "icon", url: "/favicon-32-v4.png", sizes: "32x32", type: "image/png" },
    { rel: "icon", url: "/favicon-16-v4.png", sizes: "16x16", type: "image/png" },
    { rel: "icon", url: "/favicon-v4.ico", sizes: "32x32" },
    { rel: "icon", url: "/favicon-48-v3.png", sizes: "48x48", type: "image/png" },
    { rel: "icon", url: "/favicon-96-v3.png", sizes: "96x96", type: "image/png" },
    { rel: "icon", url: "/favicon-144-v3.png", sizes: "144x144", type: "image/png" },
    { rel: "icon", url: "/favicon-192-v3.png", sizes: "192x192", type: "image/png" },
    { rel: "icon", url: "/favicon-512-v3.png", sizes: "512x512", type: "image/png" },
    { rel: "apple-touch-icon", url: "/apple-touch-icon-v3.png", sizes: "180x180", type: "image/png" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Instant Font",
      url: SITE_URL,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any (Web Browser)",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description:
        "Free aesthetic Unicode font generator for Instagram bios, TikTok captions, and music release posts with instant one-tap copy.",
      creator: { "@type": "Organization", name: "deVee Studio", url: "https://www.devee-music.com" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`h-full ${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="relative min-h-full flex flex-col bg-black text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="relative z-10 flex flex-col min-h-full">
          <ToolHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
