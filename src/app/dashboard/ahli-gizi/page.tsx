"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/context/AppContext";
import { DAFTAR_ALERGEN } from "@/lib/seedData";
import { kategoriKalori, prosesForwardChaining } from "@/lib/forwardChaining";
import { Printer, RotateCcw, Save, Trash2 } from "lucide-react";

const PRESETS = [1500, 1800, 2000, 2200];

export default function AhliGiziPage() {
  const { menus, rules, riwayat, addRiwayat, deleteRiwayat } = useApp();
  const [kalori, setKalori] = useState<number>(1800);
  const [alergiDipilih, setAlergiDipilih] = useState<string[]>(["Kacang"]);
  const [savedNotice, setSavedNotice] = useState(false);

  const toggleAlergi = (item: string) => {
    setAlergiDipilih((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const { hasil, errorMsg } = useMemo(() => {
    try {
      return {
        hasil: prosesForwardChaining(kalori, alergiDipilih, menus, rules),
        errorMsg: "",
      };
    } catch (err) {
      return {
        hasil: null,
        errorMsg: err instanceof Error ? err.message : "Input tidak valid",
      };
    }
  }, [kalori, alergiDipilih, menus, rules]);

  const handleSimpan = () => {
    if (!hasil) return;
    addRiwayat({
      target_kalori: kalori,
      kategori: hasil.kategori,
      alergi: alergiDipilih,
      menu_hasil: hasil.rekomendasi.map((r) => r.menu.nama_menu),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <AppShell
      title="Rekomendasi Menu Makanan Sehat"
      subtitle="Mesin inferensi Forward Chaining: hanya memproses menu tervalidasi Ketua SPPG"
      allowedRoles={["ahli_gizi"]}
      actions={
        <>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[44px] inline-flex items-center gap-1.5 bg-white border border-[#D6D3CD] text-[#0F172A] text-xs font-semibold px-4 py-2 rounded-xl hover:bg-[#FAF8F4] transition-colors"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Cetak PDF</span>
          </button>
          <button
            type="button"
            onClick={handleSimpan}
            disabled={!hasil}
            className="min-h-[44px] inline-flex items-center gap-1.5 bg-[#14532D] hover:bg-[#166534] disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>{savedNotice ? "Tersimpan!" : "Simpan Riwayat"}</span>
          </button>
        </>
      }
    >
      <div className="grid lg:grid-cols-[360px_1fr] gap-6 items-start">
        {/* Left: Parameter Input Panel */}
        <section className="bg-white border border-[#E5E0D5] rounded-2xl p-5 no-print">
          <h2 className="font-bold text-sm text-[#0F172A]">
            Parameter Kebutuhan &amp; Alergi
          </h2>
          <p className="text-xs text-[#475569] mt-1 mb-4">
            Masukkan target kalori harian pasien dan tandai bahan pemicu alergi.
          </p>

          <label
            htmlFor="target-kalori"
            className="block text-xs font-semibold text-[#0F172A] mb-1.5"
          >
            Target Kalori Harian (kkal)
          </label>
          <div className="flex items-center border-2 border-[#14532D] rounded-xl px-3.5 py-2 mb-3 bg-white focus-within:ring-2 focus-within:ring-[#14532D]/30">
            <input
              id="target-kalori"
              type="number"
              min={500}
              max={5000}
              value={Number.isNaN(kalori) ? "" : kalori}
              onChange={(e) => setKalori(Number(e.target.value))}
              className="w-full text-xl font-extrabold text-[#0F172A] tabular-nums bg-transparent focus:outline-none"
            />
            <span className="text-xs font-medium text-[#475569] shrink-0">
              kkal / hari
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2 mb-3">
            {PRESETS.map((p) => {
              const active = kalori === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setKalori(p)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-2 py-1.5 rounded-xl text-xs font-semibold tabular-nums border transition-colors ${
                    active
                      ? "bg-[#ECFDF5] border-[#14532D] text-[#14532D]"
                      : "bg-[#FAF8F4] border-[#E5E0D5] text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  {p.toLocaleString("id-ID")}
                </button>
              );
            })}
          </div>

          {errorMsg ? (
            <div
              role="alert"
              className="text-xs text-red-800 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 mb-5"
            >
              {errorMsg}
            </div>
          ) : (
            <div className="text-xs font-medium text-[#14532D] bg-[#ECFDF5] border border-[#BBF7D0] rounded-xl px-3.5 py-2.5 mb-5">
              Kategori Terdeteksi: <strong>{kategoriKalori(kalori)}</strong>
            </div>
          )}

          <fieldset className="mb-5">
            <legend className="block text-xs font-semibold text-[#0F172A] mb-2">
              Alergi Bahan Makanan (pilih satu atau lebih)
            </legend>
            <div className="flex flex-wrap gap-2">
              {DAFTAR_ALERGEN.map((item) => {
                const active = alergiDipilih.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleAlergi(item)}
                    className={`min-h-[44px] px-3.5 py-1.5 rounded-full text-xs border transition-colors ${
                      active
                        ? "bg-red-50 border-red-300 text-red-900 font-semibold"
                        : "bg-white border-[#D6D3CD] text-[#334155] hover:bg-[#FAF8F4]"
                    }`}
                  >
                    {active ? `✕ ${item}` : item}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <p className="text-xs text-[#475569] border-t border-[#E5E0D5] pt-3.5 leading-relaxed">
            Catatan: Hasil rekomendasi didasarkan pada aturan pakar internal dan validasi Ketua SPPG, bukan pengganti konsultasi medis langsung.
          </p>
        </section>

        {/* Right: Results + Trace */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold text-sm text-[#0F172A]">
              Hasil Rekomendasi ({hasil ? hasil.rekomendasi.length : 0} Menu Valid &amp; Aman)
            </h2>
            <span className="text-xs text-[#475569] tabular-nums">
              Target: {kalori || 0} kkal · Alergi:{" "}
              {alergiDipilih.length ? alergiDipilih.join(", ") : "Tidak ada"}
            </span>
          </div>

          {hasil && hasil.rekomendasi.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout">
                {hasil.rekomendasi.map(({ rule, menu }) => (
                  <motion.article
                    layout
                    key={menu.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white border border-[#E5E0D5] rounded-2xl p-5 flex flex-col gap-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold bg-[#FAF8F4] border border-[#E5E0D5] text-[#0F172A] px-2.5 py-0.5 rounded-lg">
                        {rule.kode_rule}
                      </span>
                      <span className="text-xs font-semibold text-[#14532D] bg-[#ECFDF5] border border-[#BBF7D0] px-2.5 py-0.5 rounded-full">
                        Valid · Aman Alergi
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-base text-[#0F172A]">
                        {menu.nama_menu}
                      </h3>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-2xl font-extrabold text-[#14532D] tabular-nums">
                          {menu.total_kalori}
                        </span>
                        <span className="text-xs text-[#475569]">kkal / porsi</span>
                      </div>
                    </div>

                    {/* Macro Progress Bars */}
                    <div className="space-y-2 bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl p-3 text-xs tabular-nums">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-[#475569]">Protein</span>
                          <strong className="text-[#0F172A]">{menu.protein} g</strong>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#14532D]"
                            style={{
                              width: `${Math.min(100, Math.round((menu.protein / 75) * 100))}%`,
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-[#475569]">Karbohidrat</span>
                          <strong className="text-[#0F172A]">{menu.karbohidrat} g</strong>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-sky-600"
                            style={{
                              width: `${Math.min(100, Math.round((menu.karbohidrat / 90) * 100))}%`,
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-[#475569]">Lemak</span>
                          <strong className="text-[#0F172A]">{menu.lemak} g</strong>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#C2410C]"
                            style={{
                              width: `${Math.min(100, Math.round((menu.lemak / 35) * 100))}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-[#475569] leading-relaxed">
                      <strong className="text-[#0F172A]">Komposisi:</strong>{" "}
                      {menu.komposisi
                        .map((k) => `${k.nama_bahan} (${k.takaran_gram}g)`)
                        .join(", ")}
                    </p>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="bg-white border border-[#E5E0D5] rounded-2xl p-6 text-sm text-[#475569]">
              <p className="font-semibold text-[#0F172A] mb-1">
                Tidak ada menu yang cocok untuk kombinasi parameter ini.
              </p>
              <p className="text-xs">
                Coba ubah rentang target kalori atau kurangi filter alergi, lalu periksa rincian eliminasi pada jejak penalaran di bawah.
              </p>
            </div>
          )}

          {hasil && hasil.dieliminasiAlergi.length > 0 && (
            <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl px-4 py-3 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
              <span>
                <strong>
                  {hasil.dieliminasiAlergi.length} menu disaring filter keamanan alergi:
                </strong>{" "}
                {hasil.dieliminasiAlergi
                  .map((x) => `${x.menu.nama_menu} (${x.alergen.join(", ")})`)
                  .join("; ")}
              </span>
              <span className="font-bold text-[#C2410C]">Filter Alergi Aktif</span>
            </div>
          )}

          {hasil && (
            <div className="bg-white border border-[#E5E0D5] rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-xs font-bold text-[#0F172A]">
                  Jejak Penalaran Forward Chaining
                </h3>
                <span className="text-xs text-[#475569]">
                  {hasil.jejak.length} aturan dievaluasi
                </span>
              </div>
              <div className="space-y-2 font-mono text-xs">
                {hasil.jejak.map((log) => (
                  <div
                    key={log.kode_rule}
                    className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl px-3.5 py-2"
                  >
                    <span className="text-[#334155]">
                      <strong className="text-[#0F172A]">{log.kode_rule}</strong> (
                      {log.menu_nama}): {log.alasan}
                    </span>
                    <span
                      className={`font-bold ${
                        log.status === "DIREKOMENDASIKAN"
                          ? "text-[#14532D]"
                          : log.status === "DIELIMINASI"
                          ? "text-red-800"
                          : "text-[#C2410C]"
                      }`}
                    >
                      [{log.status}]
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Riwayat Terakhir */}
          <div className="bg-white border border-[#E5E0D5] rounded-2xl p-5 no-print">
            <h3 className="text-xs font-bold text-[#0F172A] mb-3">
              Riwayat Konsultasi Tersimpan ({riwayat.length})
            </h3>
            {riwayat.length > 0 ? (
              <div className="space-y-2.5 text-xs text-[#475569]">
                {riwayat.slice(0, 6).map((r) => (
                  <div
                    key={r.id}
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E0D5] pb-2.5 last:border-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="text-[#0F172A]">
                        <strong>{r.target_kalori} kkal</strong> ({r.kategori}) · Alergi:{" "}
                        {r.alergi.length ? r.alergi.join(", ") : "Tidak ada"}
                      </div>
                      <div className="text-[#475569] mt-0.5">
                        Hasil: {r.menu_hasil.join(", ") || "Tidak ada"} ·{" "}
                        <span className="tabular-nums">{r.tanggal}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setKalori(r.target_kalori);
                          setAlergiDipilih(r.alergi);
                        }}
                        className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E5E0D5] bg-[#FAF8F4] text-[#14532D] font-semibold hover:bg-[#ECFDF5]"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Muat Ulang</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteRiwayat(r.id)}
                        aria-label={`Hapus riwayat ${r.target_kalori} kkal tanggal ${r.tanggal}`}
                        className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-800 hover:bg-red-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#475569]">
                Belum ada riwayat konsultasi tersimpan. Tekan &quot;Simpan Riwayat&quot; di kanan atas untuk mencatat hasil konsultasi saat ini.
              </p>
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
