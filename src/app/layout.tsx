import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BUSINESS_INFO } from "@/data/business";

export const metadata: Metadata = {
  title: `${BUSINESS_INFO.name} | Make the World Move Better`,
  description:
    "Movement 47 Physiotherapy in R.S. Puram, Coimbatore — Make the World Move Better. Science-driven physiotherapy, spine & disc rehab, sports performance, and active recovery led by Akhilan and Elakkiyaa. 5.0 ★ Google Rating.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
