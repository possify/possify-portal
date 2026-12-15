import {
  Zap,
  Package,
  KeyRound,
  Cloud,
  Smartphone,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    accent: "emerald",
    title: "Transaksi Kasir Cepat",
    description:
      "Pilih produk, hitung total & kembalian otomatis, dan catat metode pembayaran dalam hitungan detik.",
  },
  {
    icon: Package,
    accent: "teal",
    title: "Produk & Bahan Baku",
    description:
      "Pantau stok barang jadi sekaligus manajemen bahan baku (ingredients) agar inventaris tetap terkontrol.",
  },
  {
    icon: KeyRound,
    accent: "emerald",
    title: "Login Email & PIN Cepat",
    description:
      "Dukung login dengan Email/Sandi atau PIN 4-digit untuk pergantian shift kasir yang praktis.",
  },
  {
    icon: Cloud,
    accent: "teal",
    title: "Cloud & Local Persistence",
    description:
      "Sinkronisasi data ke cloud database sekaligus dukungan penyimpanan lokal agar tetap responsif.",
  },
  {
    icon: Smartphone,
    accent: "emerald",
    title: "Installable PWA",
    description:
      "Bisa dipasang langsung di layar utama Android, iOS, tablet, maupun desktop layaknya aplikasi native.",
  },
  {
    icon: Rocket,
    accent: "teal",
    title: "Mudah di-Hosting",
    description:
      "Arsitektur Next.js modern yang siap di-deploy ke Vercel dalam hitungan menit tanpa konfigurasi VPS.",
  },
];

export function FeaturesSection() {
  return (
    <section id="fitur" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Fitur Unggulan
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
          Semua yang Dibutuhkan Kasir Modern
        </h2>
        <p className="text-sm text-slate-400 mt-2.5">
          Dirancang ringan untuk operasional harian UMKM, kafe, restoran, hingga
          toko retail.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((item) => {
          const Icon = item.icon;
          const badgeClass =
            item.accent === "emerald"
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-teal-500/15 text-teal-400";

          return (
            <div
              key={item.title}
              className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-colors"
            >
              <div
                className={`w-10 h-10 rounded-xl ${badgeClass} flex items-center justify-center mb-4`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
