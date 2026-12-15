import { GitBranch, Sliders, Rocket, ArrowUpRight } from "lucide-react";

const steps = [
  {
    step: "Langkah 01",
    icon: GitBranch,
    title: "Fork / Clone Repository",
    description:
      "Siapkan source code Next.js Possify di akun GitHub, GitLab, atau Bitbucket Anda untuk dihubungkan ke Vercel.",
  },
  {
    step: "Langkah 02",
    icon: Sliders,
    title: "Konfigurasi Environment",
    description:
      "Hubungkan database cloud pilihan Anda dan masukkan variabel environment pada pengaturan project di Vercel.",
  },
  {
    step: "Langkah 03",
    icon: Rocket,
    title: "Deploy & Langsung Pakai",
    description:
      "Klik Deploy. Aplikasi kasir langsung online dengan HTTPS otomatis dan siap di-install sebagai PWA di perangkat kasir.",
  },
];

export function HostingSection() {
  return (
    <section
      id="hosting"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-800/70"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Self-Hosting Mudah
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
            3 Langkah Deploy Possify di Vercel
          </h2>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl">
            Tanpa perlu sewa atau setup VPS manual. Possify dirancang agar siap
            jalan langsung di platform cloud modern.
          </p>
        </div>

        <a
          href="https://possify.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-semibold text-emerald-400 transition shrink-0"
        >
          Lihat Contoh Live
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {steps.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 text-xs font-bold">
                  {item.step}
                </span>
                <Icon className="w-5 h-5 text-slate-400" />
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
