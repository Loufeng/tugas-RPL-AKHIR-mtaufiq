"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "@/components/BrandLogo";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { loginDemo, menus } = useApp();

  const sampleMenu =
    menus.find((m) => m.status_validasi === "Valid") ?? menus[0];
  const validCount = menus.filter((m) => m.status_validasi === "Valid").length;

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(".gsap-hero", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const masukSebagai = (
    role: "ahli_gizi" | "chef" | "ketua_sppg",
    path: string
  ) => {
    loginDemo(role);
    router.push(path);
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#FAF8F4] text-[#0F172A] flex flex-col"
    >
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E5E0D5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="rounded-lg">
            <BrandLogo />
          </Link>
          <nav
            aria-label="Navigasi beranda"
            className="flex items-center gap-2 sm:gap-4"
          >
            <Link
              href="/dashboard/gizi"
              className="hidden sm:inline-flex min-h-[44px] items-center text-xs font-semibold text-[#475569] hover:text-[#0F172A] px-2.5"
            >
              Informasi Gizi
            </Link>
            <Link
              href="/login"
              className="min-h-[44px] inline-flex items-center text-xs sm:text-sm font-semibold text-[#0F172A] hover:text-[#14532D] px-3 rounded-xl"
            >
              Masuk
            </Link>
            <button
              type="button"
              onClick={() => masukSebagai("ahli_gizi", "/dashboard/ahli-gizi")}
              className="min-h-[44px] text-xs sm:text-sm font-semibold bg-[#14532D] hover:bg-[#166534] text-white px-4 py-2 rounded-xl transition-colors"
            >
              Buka Konsultasi
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Asymmetric Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 md:pt-16 md:pb-20">
          <div className="grid lg:grid-cols-[1.12fr_0.88fr] gap-8 lg:gap-10 items-center">
            <div>
              <p className="gsap-hero text-xs font-bold uppercase tracking-wider text-[#C2410C] mb-3">
                Satuan Pelayanan Pemenuhan Gizi, Tapos Depok
              </p>
              <h1 className="gsap-hero text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#0F172A] leading-[1.15] mb-4">
                Menu sehat terukur kalori, aman alergi, dan tervalidasi tim gizi.
              </h1>
              <p className="gsap-hero text-sm sm:text-base text-[#475569] leading-relaxed mb-7 max-w-xl">
                Sistem pendukung keputusan operasional untuk menyusun komposisi bahan pangan, memvalidasi kelayakan sajian, dan merekomendasikan menu menggunakan metode Forward Chaining yang transparan.
              </p>

              <div className="gsap-hero flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => masukSebagai("ahli_gizi", "/dashboard/ahli-gizi")}
                  className="min-h-[44px] inline-flex items-center gap-2 bg-[#14532D] hover:bg-[#166534] text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
                >
                  Mulai Konsultasi Ahli Gizi
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <Link
                  href="/dashboard/gizi"
                  className="min-h-[44px] inline-flex items-center bg-white border border-[#D6D3CD] text-[#0F172A] font-semibold text-sm px-5 py-3 rounded-xl hover:bg-[#F1EFEA] transition-colors"
                >
                  Lihat Daftar Nilai Gizi
                </Link>
              </div>

              <div className="gsap-hero mt-7 pt-5 border-t border-[#E5E0D5] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                <span className="font-semibold text-[#57534E]">Akses cepat peran lain:</span>
                <button
                  type="button"
                  onClick={() => masukSebagai("chef", "/dashboard/chef")}
                  className="min-h-[44px] inline-flex items-center font-bold text-[#14532D] underline underline-offset-4 hover:text-[#166534]"
                >
                  Masuk sebagai Chef
                </button>
                <button
                  type="button"
                  onClick={() => masukSebagai("ketua_sppg", "/dashboard/ketua")}
                  className="min-h-[44px] inline-flex items-center font-bold text-[#14532D] underline underline-offset-4 hover:text-[#166534]"
                >
                  Masuk sebagai Ketua SPPG
                </button>
              </div>
            </div>

            {/* Live Product Preview Card */}
            {sampleMenu && (
              <aside
                aria-label="Contoh hasil rekomendasi menu"
                className="gsap-hero bg-white rounded-2xl border border-[#E5E0D5] p-5 sm:p-6 space-y-4 shadow-[0_14px_34px_-16px_rgba(20,83,45,0.16)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#ECFDF5] text-[#14532D] border border-[#BBF7D0]">
                    Contoh Output Rekomendasi
                  </span>
                  <span className="text-xs font-mono text-[#475569]">
                    {validCount} Menu Tervalidasi
                  </span>
                </div>

                <div className="rounded-xl p-4 flex items-center gap-4 bg-[#FAF8F4] border border-[#E5E0D5]">
                  <svg
                    width="68"
                    height="68"
                    viewBox="0 0 72 72"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <circle cx="36" cy="36" r="34" fill="#FFFFFF" stroke="#E5E0D5" strokeWidth="2" />
                    <circle cx="26" cy="30" r="11" fill="#FDE68A" />
                    <path d="M22 28C24 25 29 26 30 30C27 32 23 32 22 28Z" fill="#B45309" />
                    <circle cx="46" cy="29" r="9" fill="#DCFCE7" />
                    <circle cx="44" cy="28" r="3" fill="#16A34A" />
                    <circle cx="49" cy="31" r="2.5" fill="#15803D" />
                    <ellipse cx="36" cy="48" rx="14" ry="7" fill="#E7E5E4" />
                  </svg>
                  <div className="min-w-0">
                    <div className="font-bold text-sm sm:text-base text-[#0F172A] leading-snug">
                      {sampleMenu.nama_menu}
                    </div>
                    <div className="text-xs text-[#475569] mt-1 tabular-nums">
                      {sampleMenu.total_kalori} kkal/porsi · Status: {sampleMenu.status_validasi}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="text-xs px-2 py-0.5 rounded font-semibold bg-[#ECFDF5] text-[#14532D]">
                        Aman Alergi
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded font-semibold bg-[#FFF7ED] text-[#C2410C]">
                        Tinggi Protein
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs tabular-nums">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#475569]">Protein</span>
                      <strong className="text-[#0F172A]">{sampleMenu.protein} g</strong>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#14532D]"
                        style={{ width: `${Math.min(100, Math.round((sampleMenu.protein / 75) * 100))}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#475569]">Karbohidrat</span>
                      <strong className="text-[#0F172A]">{sampleMenu.karbohidrat} g</strong>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-sky-600"
                        style={{ width: `${Math.min(100, Math.round((sampleMenu.karbohidrat / 90) * 100))}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#475569]">Lemak</span>
                      <strong className="text-[#0F172A]">{sampleMenu.lemak} g</strong>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#C2410C]"
                        style={{ width: `${Math.min(100, Math.round((sampleMenu.lemak / 35) * 100))}%` }}
                      />
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#475569] border-t border-[#E5E0D5] pt-3">
                  <strong>Komposisi:</strong>{" "}
                  {sampleMenu.komposisi.map((k) => `${k.nama_bahan} (${k.takaran_gram}g)`).join(", ")}
                </p>
              </aside>
            )}
          </div>
        </section>

        {/* Varied Rhythm Workflow Section */}
        <section className="bg-white border-t border-[#E5E0D5] py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-[290px_1fr] gap-8 items-start">
            <div className="gsap-reveal">
              <h2 className="text-xl font-bold text-[#0F172A]">
                Alur Pengawasan Gizi Tiga Peran
              </h2>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                Setiap menu melewati penyusunan bahan, verifikasi kelayakan Ketua SPPG, dan penyaringan alergen otomatis sebelum direkomendasikan.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="gsap-reveal p-5 rounded-xl bg-[#FAF8F4] border border-[#E5E0D5] border-l-4 border-l-[#14532D]">
                <div className="text-xs font-bold text-[#14532D] mb-1.5">
                  01. Penyusunan Chef
                </div>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Kelola bahan per 100g, hitung kalori serta makro otomatis, dan ajukan menu atau simpan sebagai draft.
                </p>
              </div>
              <div className="gsap-reveal p-5 rounded-xl bg-[#FAF8F4] border border-[#E5E0D5] border-l-4 border-l-[#C2410C]">
                <div className="text-xs font-bold text-[#C2410C] mb-1.5">
                  02. Validasi Ketua SPPG
                </div>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Periksa antrean menu baru, atur rentang kalori aturan pakar, dan setujui atau beri catatan revisi.
                </p>
              </div>
              <div className="gsap-reveal p-5 rounded-xl bg-[#FAF8F4] border border-[#E5E0D5] border-l-4 border-l-[#0F172A]">
                <div className="text-xs font-bold text-[#0F172A] mb-1.5">
                  03. Konsultasi Ahli Gizi
                </div>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Tentukan target kalori dan alergi pasien untuk melihat rekomendasi aman lengkap dengan jejak penalaran.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#F1EFEA] border-t border-[#E5E0D5] py-5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
          <span>SPPG Tapos Depok: Sistem Rekomendasi Menu Makanan Sehat</span>
          <span>Rekomendasi berbasis aturan pakar internal, bukan pengganti konsultasi medis langsung</span>
        </div>
      </footer>
    </div>
  );
}
