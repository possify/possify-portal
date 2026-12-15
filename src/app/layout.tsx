import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Possify Portal — Aplikasi Kasir Modern & Mudah di-Hosting",
  description:
    "Portal informasi, simulasi interaktif, dan panduan hosting untuk Possify: sistem Point of Sale (POS) berbasis web yang cepat, responsif, mendukung mode Owner & Kasir, serta siap deploy di Vercel.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
        {children}
      </body>
    </html>
  );
}
