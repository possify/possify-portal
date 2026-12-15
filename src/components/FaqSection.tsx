"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Apakah Possify bisa langsung dicoba tanpa mendaftar?",
    answer:
      "Ya! Buka possify.vercel.app lalu pilih tombol Demo Owner (PIN: 1234) atau Demo Kasir (PIN: 1111) untuk langsung mencoba fitur aplikasi.",
  },
  {
    question: "Apakah bisa di-install di HP atau tablet kasir?",
    answer:
      "Bisa. Possify sudah mendukung PWA (Progressive Web App) dengan manifest bawaan, sehingga Anda dapat memasangnya langsung dari browser Android, iOS, maupun Desktop.",
  },
  {
    question: "Bagaimana sistem penyimpanan datanya?",
    answer:
      "Possify menggabungkan Cloud Database dengan Local Persistence agar data transaksi, produk, dan bahan baku tetap aman serta terasa cepat saat digunakan.",
  },
  {
    question: "Apakah sulit untuk melakukan self-hosting?",
    answer:
      "Tidak. Karena dibangun menggunakan Next.js dan Tailwind CSS, Anda cukup melakukan fork/clone repository, mengatur environment variable database, dan deploy 1-klik ke Vercel.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="max-w-4xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-800/70"
    >
      <div className="text-center mb-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          FAQ
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
          Pertanyaan yang Sering Diajukan
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.question}
              className="rounded-2xl bg-slate-900/75 border border-slate-800 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-900 transition"
              >
                <span className="text-sm sm:text-base font-semibold text-white">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                    isOpen ? "rotate-180 text-emerald-400" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
