import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { QuoteProvider } from "@/components/QuoteContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { QuoteModal } from "@/components/QuoteModal";
import { FloatingQuickActions } from "@/components/FloatingQuickActions";
import { ScrollToTop } from "@/components/ScrollToTop";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Industrial & Architectural Powder Coating Services`,
    template: `%s – ${siteConfig.name}`,
  },
  description:
    "Rainbow Coating provides high-quality industrial and architectural powder coating services. Durable finishes, 7-tank phosphating process, RAL color shades, and expert technical team.",
  keywords: [
    "Rainbow Coating",
    "powder coating",
    "industrial powder coating",
    "architectural powder coating",
    "7 tank phosphating process",
    "RAL color shade powder coating",
    "wood effect powder coating",
    "anti-microbial powder coating",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <QuoteProvider>
          <ScrollToTop />
          <Navbar />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
          <QuoteModal />
          <FloatingQuickActions />
        </QuoteProvider>
      </body>
    </html>
  );
}
