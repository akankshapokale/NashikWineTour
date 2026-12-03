import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { LenisProvider } from "@/lib/lenis";

const playfair = localFont({
  src: "../public/fonts/PlayfairDisplay-Variable.ttf",
  variable: "--font-playfair",
  display: "swap",
  weight: "400 900",
});

const inter = localFont({
  src: "../public/fonts/Inter-Variable.ttf",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Nashik Wine Tours",
  description: "Discover Nashik Valley through curated vineyard visits, winery experiences, and personalised wine tours.",
  openGraph: {
    title: "Nashik Wine Tours",
    description: "Discover Nashik Valley through curated vineyard visits, winery experiences, and personalised wine tours.",
    siteName: "Nashik Wine Tours",
    type: "website",
  },
  icons: {
    icon: [{ url: "/nashik-wine-tours-logo.png", type: "image/png" }],
    shortcut: "/nashik-wine-tours-logo.png",
    apple: "/nashik-wine-tours-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} antialiased`}>
      <body>
        <LenisProvider>
          <Header />
          {children}
        </LenisProvider>
        <WhatsAppFloat />
      </body>
    </html>
  );
}
