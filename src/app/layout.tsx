import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SiteLoader } from "@/components/SiteLoader";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Illuminate. Inspire. Elevate.",
  description: "Illuminate. Inspire. Elevate.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full bg-black text-white font-sans antialiased selection:bg-white/20 selection:text-white">
        <SiteLoader />
        {children}
      </body>
    </html>
  );
}
