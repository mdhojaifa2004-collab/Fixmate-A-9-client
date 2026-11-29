
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FixMate — Smart Device & Home Appliance Repair",
  description:
    "Book ID-verified technicians for phone, laptop, AC and appliance repairs. Upfront prices, live repair tracking and a 30-day warranty on every job.",
  keywords: [
    "FixMate",
    "device repair",
    "appliance repair",
    "AC servicing",
    "laptop repair",
    "phone screen repair",
    "Dhaka",
  ],
  openGraph: {
    title: "FixMate — Repairs you can trust, booked in minutes",
    description:
      "Verified technicians, upfront pricing and live repair tracking for phones, laptops, ACs and home appliances.",
    type: "website",
    locale: "en_US",
    siteName: "FixMate",
  },
};

export const viewport: Viewport = {
  themeColor: "#090F1D",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-navy-950 text-ink">
        {children}

        {/* Sonner Toast - Available throughout FixMate */}
        <Toaster
          position="top-right"
          richColors
          closeButton
          duration={3000}
        />
      </body>
    </html>
  );
}
