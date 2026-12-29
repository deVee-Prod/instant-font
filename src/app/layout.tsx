import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ToolHeader } from "./components/ToolHeader";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap", preload: false });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
  preload: false,
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

const SITE_URL = "https://instant-font.devee-music.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Instant Font — Free Copy & Paste IG & TikTok Fonts",
  description:
    "Generate stylish copy-and-paste Unicode fonts for Instagram bios, TikTok captions, Spotify profiles, and music promos. Instant live preview, 100% free.",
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
    siteName: "Instant Font",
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
    { rel: "icon", url: "/favicon-48-v4.png", sizes: "48x48", type: "image/png" },
    { rel: "icon", url: "/favicon-96-v4.png", sizes: "96x96", type: "image/png" },
    { rel: "icon", url: "/favicon-144-v4.png", sizes: "144x144", type: "image/png" },
    { rel: "icon", url: "/favicon-192-v4.png", sizes: "192x192", type: "image/png" },
    { rel: "icon", url: "/favicon-512-v4.png", sizes: "512x512", type: "image/png" },
    { rel: "apple-touch-icon", url: "/apple-touch-icon-v3.png", sizes: "180x180", type: "image/png" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://instant-font.devee-music.com/#website",
      "name": "deVee Music",
      "alternateName": "Instant Font by deVee",
      "url": "https://instant-font.devee-music.com/"
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://instant-font.devee-music.com/#app",
      "name": "Instant Font",
      "url": "https://instant-font.devee-music.com/",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any (Web Browser)",
      "browserRequirements": "Requires modern HTML5 browser",
      "isAccessibleForFree": true,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "description": "Generate stylish copy-and-paste Unicode fonts for Instagram bios, TikTok captions, Spotify profiles, and music promos. Instant live preview, 100% free.",
      "featureList": [
        "Instant live preview across dozens of aesthetic Unicode text styles",
        "One-tap copy and paste for Instagram bios, TikTok captions, X, and Spotify",
        "Category filters and saved favorites for fast artist promo posts",
        "Works on iOS, Android, macOS, and Windows with no app install",
        "100% free with zero sign-up required"
      ],
      "isPartOf": {
        "@type": "WebSite",
        "name": "deVee Music",
        "url": "https://www.devee-music.com/"
      },
      "creator": {
        "@type": "Organization",
        "name": "deVee Studio",
        "url": "https://www.devee-music.com"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://instant-font.devee-music.com/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How do copy-and-paste fonts work on Instagram and TikTok?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Instant Font maps your text into standard Unicode mathematical and stylized characters that paste cleanly into Instagram bios, TikTok captions, Spotify artist bios, and YouTube titles."
          }
        },
        {
          "@type": "Question",
          "name": "Is Instant Font free to use on mobile and desktop?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Type your text once, preview all styles live, and tap any font to copy it instantly on iPhone, Android, or desktop."
          }
        }
      ]
    }
  ]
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
