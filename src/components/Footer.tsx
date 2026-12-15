import { Store, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800/80 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <Store className="w-4 h-4 text-white" />
          </div>
          <span>
            <strong className="text-white">Possify Portal</strong> &bull;
            Aplikasi Kasir Modern &amp; Mudah di-Hosting
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs text-slate-300">
            Next.js + Tailwind CSS
          </span>
          <a
            href="https://possify.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium transition"
          >
            possify.vercel.app
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
