import type { Metadata, Viewport } from "next";
import { EB_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ShopProvider } from "@/components/providers/ShopProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const headingFont = EB_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mewa Masaley — Premium Dry Fruits, Authentic Indian Masale & Gifting",
  description:
    "Shop curated single-origin Dry Fruits, authentic Indian Masale, and royal gift hampers from Mewa Masaley by Dhanvi Enterprises.",
  applicationName: "Mewa Masaley",
  openGraph: {
    title: "Mewa Masaley — Pure by origin. Premium by choice.",
    description:
      "Shop curated Dry Fruits & Authentic Masale directly from Mewa Masaley.",
    siteName: "Mewa Masaley",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#173D25",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScrollProvider>
          <ShopProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </ShopProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
