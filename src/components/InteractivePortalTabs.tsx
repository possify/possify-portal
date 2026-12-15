"use client";

import { useState } from "react";
import {
  ShoppingCart,
  BarChart3,
  CloudUpload,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Terminal,
} from "lucide-react";

type TabId = "pos" | "owner" | "deploy";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
}

const sampleProducts: Product[] = [
  { id: "p1", name: "Kopi Susu Aren", category: "Minuman", price: 18000 },
  { id: "p2", name: "Matcha Latte", category: "Minuman", price: 22000 },
  { id: "p3", name: "Croissant Butter", category: "Pastry", price: 15000 },
  { id: "p4", name: "Es Teh Manis", category: "Minuman", price: 8000 },
  { id: "p5", name: "Nasi Goreng Spesial", category: "Makanan", price: 28000 },
  { id: "p6", name: "Roti Bakar Cokelat", category: "Snack", price: 16000 },
];

function formatRupiah(amount: number): string {
  return "Rp " + amount.toLocaleString("id-ID");
}

export function InteractivePortalTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("pos");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cashInput, setCashInput] = useState<number>(50000);
  const [checkoutDone, setCheckoutDone] = useState<string | null>(null);

  const addItem = (id: string) => {
    setCheckoutDone(null);
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const decrementItem = (id: string) => {
    setCheckoutDone(null);
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const clearCart = () => {
    setCart({});
    setCheckoutDone(null);
  };

  const cartEntries = Object.entries(cart)
    .map(([id, qty]) => {
      const product = sampleProducts.find((p) => p.id === id);
      return product ? { product, qty } : null;
    })
    .filter((item): item is { product: Product; qty: number } => item !== null);

  const total = cartEntries.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );
  const change = cashInput >= total ? cashInput - total : 0;

  const handleCheckout = () => {
    if (total === 0 || cashInput < total) return;
    setCheckoutDone(
      `Transaksi ${formatRupiah(total)} berhasil! Kembalian: ${formatRupiah(change)}`
    );
    setCart({});
  };

  return (
    <section
      id="simulasi"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-800/70"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Eksplorasi Alur
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
            Simulasi Modul &amp; Cara Hosting
          </h2>
          <p className="text-sm text-slate-400 mt-2">
            Coba langsung simulasi layar kasir, intip dashboard owner, atau lihat
            alur deploy ke Vercel.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("pos")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
              activeTab === "pos"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950/50"
                : "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            1. Layar Kasir (POS)
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("owner")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
              activeTab === "owner"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950/50"
                : "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            2. Dashboard Owner
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("deploy")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
              activeTab === "deploy"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950/50"
                : "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <CloudUpload className="w-4 h-4" />
            3. Deploy Vercel
          </button>
        </div>
      </div>

      {/* Tab 1: Simulasi Layar Kasir */}
      {activeTab === "pos" && (
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-5 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">
                  Katalog Produk (Simulasi)
                </h3>
                <span className="text-xs text-emerald-400">
                  Klik produk untuk menambahkan ke struk
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {sampleProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => addItem(product.id)}
                    className="p-4 rounded-2xl bg-slate-950/80 hover:bg-slate-800/90 border border-slate-800 hover:border-emerald-500/50 text-left transition cursor-pointer group"
                  >
                    <span className="text-[11px] font-medium text-slate-400">
                      {product.category}
                    </span>
                    <div className="text-sm font-bold text-white mt-0.5 group-hover:text-emerald-300 transition">
                      {product.name}
                    </div>
                    <div className="text-xs font-semibold text-emerald-400 mt-2">
                      {formatRupiah(product.price)}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-slate-950 border border-slate-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                  <span className="text-sm font-bold text-white">
                    Keranjang Kasir
                  </span>
                  {cartEntries.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCart}
                      className="inline-flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Kosongkan
                    </button>
                  )}
                </div>

                {checkoutDone && (
                  <div className="mb-3 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{checkoutDone}</span>
                  </div>
                )}

                {cartEntries.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-500">
                    Belum ada item dipilih. Klik produk di sebelah kiri untuk
                    simulasi transaksi.
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                    {cartEntries.map(({ product, qty }) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between gap-2 text-xs bg-slate-900/80 px-3 py-2 rounded-xl border border-slate-800/80"
                      >
                        <div>
                          <div className="font-semibold text-white">
                            {product.name}
                          </div>
                          <div className="text-slate-400">
                            {formatRupiah(product.price * qty)}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => decrementItem(product.id)}
                            aria-label={`Kurangi ${product.name}`}
                            className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center font-bold text-white">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => addItem(product.id)}
                            aria-label={`Tambah ${product.name}`}
                            className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-sm font-bold text-white">
                  <span>Total Tagihan</span>
                  <span className="text-emerald-400 text-base">
                    {formatRupiah(total)}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Uang Diterima</span>
                    <span>
                      Kembalian:{" "}
                      <strong className="text-white">
                        {formatRupiah(change)}
                      </strong>
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[total, 50000, 100000].map((nominal, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCashInput(nominal)}
                        className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition cursor-pointer ${
                          cashInput === nominal
                            ? "bg-emerald-600/20 border-emerald-500 text-emerald-300"
                            : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                        }`}
                      >
                        {idx === 0 ? "Uang Pas" : formatRupiah(nominal)}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={total === 0 || cashInput < total}
                  onClick={handleCheckout}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs sm:text-sm font-semibold transition cursor-pointer disabled:cursor-not-allowed"
                >
                  Proses Pembayaran
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Dashboard Owner */}
      {activeTab === "owner" && (
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="text-xs text-slate-400">
                Omzet Hari Ini (Ilustrasi)
              </div>
              <div className="text-2xl font-bold text-emerald-400 mt-1.5">
                Rp 2.450.000
              </div>
              <div className="text-xs text-slate-500 mt-1">
                +14% dibanding kemarin
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="text-xs text-slate-400">Total Transaksi</div>
              <div className="text-2xl font-bold text-white mt-1.5">
                64 Struk
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Rata-rata Rp 38.280 / struk
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="text-xs text-slate-400">
                Stok Bahan Baku Menipis
              </div>
              <div className="text-2xl font-bold text-amber-400 mt-1.5">
                3 Item
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Perlu restock segera
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                API Terintegrasi per Toko (<code className="text-emerald-300">storeId</code>):
              </span>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-emerald-300">
                /api/products
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-emerald-300">
                /api/transactions
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-emerald-300">
                /api/ingredients
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-emerald-300">
                /api/settings
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Panduan Deploy Vercel */}
      {activeTab === "deploy" && (
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 text-xs font-bold">
                Langkah 1
              </span>
              <h3 className="text-base font-bold text-white mt-3">
                Fork / Clone Repository
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                Siapkan source code Next.js Possify di akun GitHub, GitLab, atau
                Bitbucket Anda.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="inline-block px-2.5 py-1 rounded-lg bg-teal-500/15 text-teal-400 text-xs font-bold">
                Langkah 2
              </span>
              <h3 className="text-base font-bold text-white mt-3">
                Konfigurasi Environment
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                Hubungkan database cloud pilihan Anda dan masukkan variabel
                environment pada dashboard project Vercel.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 text-xs font-bold">
                Langkah 3
              </span>
              <h3 className="text-base font-bold text-white mt-3">
                Deploy &amp; Langsung Pakai
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                Klik Deploy. Aplikasi kasir langsung online dengan HTTPS
                otomatis dan siap di-install sebagai PWA di perangkat kasir.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
