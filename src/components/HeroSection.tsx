"use client";

import { useState } from "react";
import { Store, ShieldCheck, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

type DemoRole = "owner" | "kasir";

const roleDetails: Record<
  DemoRole,
  {
    title: string;
    pin: string;
    summary: string;
    permissions: string[];
  }
> = {
  owner: {
    title: "Akses Owner",
    pin: "1234",
    summary:
      "Kontrol penuh untuk pemilik usaha: manajemen katalog produk, stok bahan baku, laporan penjualan, dan pengaturan toko.",
    permissions: [
      "Kelola produk & bahan baku (/api/products, /api/ingredients)",
      "Pantau riwayat transaksi & laporan omzet",
      "Atur konfigurasi toko & akses staf (/api/settings)",
    ],
  },
  kasir: {
    title: "Akses Kasir",
    pin: "1111",
    summary:
      "Antarmuka kasir fokus transaksi cepat untuk operasional harian tanpa risiko perubahan pengaturan sensitif.",
    permissions: [
      "Proses transaksi penjualan & hitung kembalian otomatis",
      "Login cepat menggunakan PIN 4-digit per shift",
      "Sinkronisasi real-time dengan Cloud & Local Persistence",
    ],
  },
};

export function HeroSection() {
  const [selectedRole, setSelectedRole] = useState<DemoRole>("owner");
  const active = roleDetails[selectedRole];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 bg-gradient-to-b from-emerald-950/25 via-slate-950 to-slate-950"
    >
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[640px] h-[320px] bg-emerald-600/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-700/40 text-emerald-300 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Next.js &bull; PWA Ready &bull; Siap Deploy di Vercel
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Aplikasi Kasir{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                Modern &amp; Mudah di-Hosting
              </span>{" "}
              untuk Bisnis Anda
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              <strong className="text-white">Possify</strong> adalah sistem{" "}
              <em>Point of Sale (POS)</em> berbasis web yang cepat, responsif,
              dan ringan. Mendukung peran terpisah{" "}
              <strong className="text-emerald-300">Owner</strong> &amp;{" "}
              <strong className="text-emerald-300">Kasir</strong>, manajemen
              stok bahan baku, serta penyimpanan Cloud &amp; Local Persistence.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="https://possify.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-950/60 transition"
              >
                Coba Live Demo
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#hosting"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition"
              >
                Panduan Self-Hosting
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 max-w-lg">
              <div>
                <div className="text-base sm:text-lg font-bold text-white">
                  2 Role
                </div>
                <div className="text-xs text-slate-400">Owner &amp; Kasir</div>
              </div>
              <div>
                <div className="text-base sm:text-lg font-bold text-white">
                  PWA
                </div>
                <div className="text-xs text-slate-400">HP, Tablet &amp; PC</div>
              </div>
              <div>
                <div className="text-base sm:text-lg font-bold text-white">
                  1-Klik
                </div>
                <div className="text-xs text-slate-400">Deploy Vercel</div>
              </div>
            </div>
          </div>

          {/* Right Interactive Demo Preview Card */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-800 rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
              <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 px-6 py-5 text-center text-white">
                <div className="text-2xl font-bold tracking-tight">Possify</div>
                <div className="text-xs text-emerald-50/90 mt-1 flex items-center justify-center gap-1.5">
                  <Store className="w-3.5 h-3.5" />
                  Sistem Kasir Point of Sale (POS)
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Simulasi Akun Demo Cepat:
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedRole("owner")}
                    className={`p-3 rounded-xl text-left transition cursor-pointer ${
                      selectedRole === "owner"
                        ? "border-2 border-emerald-500 bg-emerald-50"
                        : "border border-slate-200 bg-slate-50 hover:border-slate-300"
                    }`}
                  >
                    <div
                      className={`text-xs font-bold ${
                        selectedRole === "owner"
                          ? "text-emerald-800"
                          : "text-slate-800"
                      }`}
                    >
                      Demo Owner
                    </div>
                    <div
                      className={`text-xs mt-0.5 ${
                        selectedRole === "owner"
                          ? "text-emerald-600"
                          : "text-slate-500"
                      }`}
                    >
                      PIN: 1234
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedRole("kasir")}
                    className={`p-3 rounded-xl text-left transition cursor-pointer ${
                      selectedRole === "kasir"
                        ? "border-2 border-emerald-500 bg-emerald-50"
                        : "border border-slate-200 bg-slate-50 hover:border-slate-300"
                    }`}
                  >
                    <div
                      className={`text-xs font-bold ${
                        selectedRole === "kasir"
                          ? "text-emerald-800"
                          : "text-slate-800"
                      }`}
                    >
                      Demo Kasir
                    </div>
                    <div
                      className={`text-xs mt-0.5 ${
                        selectedRole === "kasir"
                          ? "text-emerald-600"
                          : "text-slate-500"
                      }`}
                    >
                      PIN: 1111
                    </div>
                  </button>
                </div>

                <div className="rounded-2xl bg-slate-100 p-4 text-xs text-slate-700 space-y-2.5">
                  <div className="font-bold text-slate-900">
                    {active.title} (PIN: {active.pin})
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {active.summary}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {active.permissions.map((perm) => (
                      <li key={perm} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{perm}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="https://possify.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-md transition"
                >
                  Masuk ke Aplikasi Live
                  <ArrowRight className="w-4 h-4" />
                </a>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Possify Cloud Database &amp; Local Persistence
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
