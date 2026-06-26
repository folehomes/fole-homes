import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Fole Homes — Homes in Albania & Kosovo",
  description: "Find your dream home in Albania and Kosovo. Apartments, houses, villas and land. Modern real estate search inspired by the best.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sq">
      <body className={`${inter.variable} font-sans antialiased bg-slate-50 text-slate-900`}>
        <Navbar />
        {children}
        <footer className="border-t border-slate-200 bg-white mt-16">
          <div className="max-w-7xl mx-auto px-6 py-10 text-sm text-slate-500 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <div>© {new Date().getFullYear()} Fole Homes — Homes in Albania &amp; Kosovo</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-slate-700">Rreth nesh</a>
              <a href="#" className="hover:text-slate-700">Kushtet</a>
              <a href="#" className="hover:text-slate-700">Kontakt</a>
              <a href="#" className="hover:text-slate-700">Bëhu agjent</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
