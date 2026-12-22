"use client";

import React, { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/context/AppContext";
import { Search } from "lucide-react";

export default function InfoGiziPage() {
  const { menus, bahanList } = useApp();
  const [cari, setCari] = useState("");
  const [filterAlergen, setFilterAlergen] = useState<"semua" | "bebas" | "alergen">("semua");

  const validMenus = useMemo(() => {
    const q = cari.trim().toLowerCase();
    return menus.filter(
      (m) =>
        m.status_validasi === "Valid" &&
        (!q ||
          m.nama_menu.toLowerCase().includes(q) ||
          m.komposisi.some((k) => k.nama_bahan.toLowerCase().includes(q)))
    );
  }, [menus, cari]);

  const filteredBahan = useMemo(() => {
    const q = cari.trim().toLowerCase();
    return bahanList.filter((b) => {
      const matchSearch =
        !q ||
        b.nama_bahan.toLowerCase().includes(q) ||
        b.alergen.toLowerCase().includes(q);
      const isBebas = b.alergen === "Tidak Ada";
      if (filterAlergen === "bebas") return matchSearch && isBebas;
      if (filterAlergen === "alergen") return matchSearch && !isBebas;
      return matchSearch;
    });
  }, [bahanList, cari, filterAlergen]);

  return (
    <AppShell
      title="Informasi Nilai Gizi"
      subtitle="Rincian kalori, protein, karbohidrat, lemak, dan status alergen menu serta bahan makanan"
      allowedRoles={["ahli_gizi", "chef", "ketua_sppg"]}
    >
      {/* Search & Filter Toolbar */}
      <section className="bg-white border border-[#E5E0D5] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <label htmlFor="cari-gizi" className="sr-only">
            Cari menu atau bahan makanan
          </label>
          <Search
            className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="cari-gizi"
            type="search"
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            placeholder="Cari nama menu, bahan, atau alergen..."
            className="w-full min-h-[44px] pl-10 pr-3.5 py-2 border border-[#D6D3CD] rounded-xl text-xs sm:text-sm text-[#0F172A] bg-[#FAF8F4] focus:bg-white focus:border-[#14532D]"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter status alergen bahan">
          {(
            [
              ["semua", "Semua Bahan"],
              ["bebas", "Bebas Alergen"],
              ["alergen", "Mengandung Alergen"],
            ] as const
          ).map(([key, label]) => {
            const active = filterAlergen === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilterAlergen(key)}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  active
                    ? "bg-[#14532D] text-white border-[#14532D]"
                    : "bg-[#FAF8F4] text-[#475569] border-[#E5E0D5] hover:text-[#0F172A]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="space-y-6">
        <section className="bg-white border border-[#E5E0D5] rounded-2xl p-5 overflow-x-auto">
          <h2 className="font-bold text-sm text-[#0F172A] mb-3">
            Menu Tervalidasi ({validMenus.length})
          </h2>
          {validMenus.length > 0 ? (
            <table className="w-full text-left text-xs tabular-nums min-w-[520px]">
              <thead>
                <tr className="border-b border-[#E5E0D5] text-[#475569]">
                  <th className="py-2.5 pr-4 font-semibold">Nama Menu</th>
                  <th className="py-2.5 pr-4 font-semibold">Kalori</th>
                  <th className="py-2.5 pr-4 font-semibold">Protein (g)</th>
                  <th className="py-2.5 pr-4 font-semibold">Karbo (g)</th>
                  <th className="py-2.5 pr-4 font-semibold">Lemak (g)</th>
                </tr>
              </thead>
              <tbody>
                {validMenus.map((m) => (
                  <tr key={m.id} className="border-b border-[#F1EFEA] last:border-0">
                    <td className="py-3 pr-4 font-semibold text-[#0F172A]">
                      {m.nama_menu}
                    </td>
                    <td className="py-3 pr-4 font-bold text-[#14532D]">
                      {m.total_kalori} kkal
                    </td>
                    <td className="py-3 pr-4 text-[#334155]">{m.protein}</td>
                    <td className="py-3 pr-4 text-[#334155]">{m.karbohidrat}</td>
                    <td className="py-3 pr-4 text-[#334155]">{m.lemak}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-xs text-[#475569] py-2">
              Tidak ada menu tervalidasi yang cocok dengan kata kunci pencarian.
            </p>
          )}
        </section>

        <section className="bg-white border border-[#E5E0D5] rounded-2xl p-5 overflow-x-auto">
          <h2 className="font-bold text-sm text-[#0F172A] mb-3">
            Referensi Bahan Makanan per 100g ({filteredBahan.length})
          </h2>
          {filteredBahan.length > 0 ? (
            <table className="w-full text-left text-xs tabular-nums min-w-[580px]">
              <thead>
                <tr className="border-b border-[#E5E0D5] text-[#475569]">
                  <th className="py-2.5 pr-4 font-semibold">Bahan</th>
                  <th className="py-2.5 pr-4 font-semibold">Kalori</th>
                  <th className="py-2.5 pr-4 font-semibold">Protein</th>
                  <th className="py-2.5 pr-4 font-semibold">Karbo</th>
                  <th className="py-2.5 pr-4 font-semibold">Lemak</th>
                  <th className="py-2.5 pr-4 font-semibold">Alergen</th>
                </tr>
              </thead>
              <tbody>
                {filteredBahan.map((b) => (
                  <tr key={b.id} className="border-b border-[#F1EFEA] last:border-0">
                    <td className="py-3 pr-4 font-semibold text-[#0F172A]">
                      {b.nama_bahan}
                    </td>
                    <td className="py-3 pr-4 text-[#334155]">{b.kalori_100g} kkal</td>
                    <td className="py-3 pr-4 text-[#334155]">{b.protein_100g} g</td>
                    <td className="py-3 pr-4 text-[#334155]">{b.karbo_100g} g</td>
                    <td className="py-3 pr-4 text-[#334155]">{b.lemak_100g} g</td>
                    <td className="py-3 pr-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          b.alergen === "Tidak Ada"
                            ? "bg-[#FAF8F4] text-[#475569] border border-[#E5E0D5]"
                            : "bg-red-50 text-red-800 border border-red-200"
                        }`}
                      >
                        {b.alergen}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-xs text-[#475569] py-2">
              Tidak ada bahan makanan yang sesuai dengan filter saat ini.
            </p>
          )}
        </section>
      </div>
    </AppShell>
  );
}
