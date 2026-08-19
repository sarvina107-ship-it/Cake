import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toast } from "@/components/Toast";
import { LiveChatWidget } from "@/components/LiveChatWidget";

export const viewport: Viewport = {
  themeColor: "#FAF6F0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Velvet & Bloom | Artisan Cake Boutique & Specialty Coffee",
    template: "%s | Velvet & Bloom Bakery"
  },
  description: "Handcrafted boutique cakes, French pastries, ceremonial matcha, and specialty espresso coffee in soft pastel aesthetics. Order online with local delivery.",
  keywords: ["artisan cakes", "custom cake builder", "specialty coffee shop", "french pastries", "bakery near me", "vegan cakes", "gluten-free bakery"],
  authors: [{ name: "Velvet & Bloom Master Bakers" }],
  openGraph: {
    title: "Velvet & Bloom | Artisan Cake Boutique & Specialty Coffee",
    description: "Handcrafted boutique cakes, French pastries, and specialty espresso coffee. Order online with local delivery.",
    url: "https://velvetandbloom.com",
    siteName: "Velvet & Bloom",
    images: [
      {
        url: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Velvet & Bloom Rose & Pistachio Velvet Layer Cake",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Velvet & Bloom | Artisan Cake Boutique & Specialty Coffee",
    description: "Order handcrafted luxury cakes and specialty coffee online.",
    images: ["https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1200&q=80"],
  },
  robots: {
    index: true,
    follow: true,
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  "name": "Velvet & Bloom",
  "image": "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80",
  "description": "Artisan cake boutique and specialty coffee cafe.",
  "priceRange": "$$",
  "servesCuisine": "Bakery, Coffee, French Pastries",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "428 Grand Blossom Ave, Suite 100",
    "addressLocality": "New York",
    "addressRegion": "NY",
    "postalCode": "10013",
    "addressCountry": "US"
  },
  "telephone": "+1-212-555-0182",
  "openingHours": "Mo-Su 07:30-21:00",
  "hasMenu": "https://velvetandbloom.com/catalog"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF6F0] text-[#2C1A1D] antialiased selection:bg-[#F8E8EE] selection:text-[#D87093]">
        <CartProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <Toast />
          <LiveChatWidget />
        </CartProvider>
      </body>
    </html>
  );
}
