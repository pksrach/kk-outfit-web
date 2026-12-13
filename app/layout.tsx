import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Kantumruy_Pro,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://kk-outfit-web.vercel.app";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const kantumruy = Kantumruy_Pro({
  subsets: ["khmer"],
  variable: "--font-khmer",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "KK OUTFIT | Gen Z Streetwear & Clothing Store",
  description:
    "Official website of KK OUTFIT Clothing Store. Trendy Gen Z streetwear for Men & Women with nationwide delivery in Cambodia. Contact: 097 94 96 982 / 097 87 93 717.",
  openGraph: {
    type: "website",
    siteName: "KK OUTFIT",
    title: "KK OUTFIT | Gen Z Streetwear & Clothing Store",
    description:
      "Official website of KK OUTFIT Clothing Store. Trendy Gen Z streetwear for Men & Women with nationwide delivery in Cambodia.",
    images: [
      {
        url: "/logo.png",
        alt: "KK OUTFIT Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/logo.png"],
  },
  icons: {
    icon: {
      url: "/logo.png",
      type: "image/png",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="km" className={`${jakarta.variable} ${kantumruy.variable}`}>
      <body className="bg-[#FAF8F5] text-[#18181B] antialiased selection:bg-[#C6A15B]/30">
        {children}
      </body>
    </html>
  );
}
