"use client";

import React, { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/context/AppContext";
import { DAFTAR_ALERGEN } from "@/lib/seedData";
import { KomposisiItem, StatusValidasi } from "@/types/sppg";
import { Pencil, Plus, Trash2, X } from "lucide-react";

type KategoriRentang = "rendah" | "sedang" | "tinggi";

const RENTANG_KALORI: Record<KategoriRentang, { label: string; min: number; max: number }> = {
  rendah: { label: "Rendah (500 - 1.499 kkal)", min: 500, max: 1499 },
  sedang: { label: "Sedang (1.500 - 2.200 kkal)", min: 1500, max: 2200 },
  tinggi: { label: "Tinggi (2.201 - 5.000 kkal)", min: 2201, max: 5000 },
};

function detectRentang(min: number): KategoriRentang {
  if (min < 1500) return "rendah";
  if (min <= 2200) return "sedang";
  return "tinggi";
}

export default function ChefPage() {
  const {
    user,
    bahanList,
    menus,
    rules,
    addMenu,
    updateMenu,
    deleteMenu,
    addBahan,
    deleteBahan,
  } = useApp();

  const defaultFirst = bahanList[0];
  const [editingMenuId, setEditingMenuId] = useState<number | null>(null);
  const [namaMenu, setNamaMenu] = useState("");
  const [kategoriRentang, setKategoriRentang] = useState<KategoriRentang>("sedang");
  const [komposisi, setKomposisi] = useState<KomposisiItem[]>(
    defaultFirst
      ? [
          {
            bahan_id: defaultFirst.id,
            nama_bahan: defaultFirst.nama_bahan,
            takaran_gram: 150,
            alergen: defaultFirst.alergen,
          },
        ]
      : []
  );

  // Form bahan baru
  const [namaBahanBaru, setNamaBahanBaru] = useState("");
  const [kalBahanBaru, setKalBahanBaru] = useState(100);
  const [proteinBahanBaru, setProteinBahanBaru] = useState(10);
  const [karboBahanBaru, setKarboBahanBaru] = useState(10);
  const [lemakBahanBaru, setLemakBahanBaru] = useState(2);
  const [alergenBaru, setAlergenBaru] = useState("Tidak Ada");

  const [feedback, setFeedback] = useState<string>("");

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(""), 3200);
  };

  const ringkasanGizi = useMemo(() => {
    let kal = 0,
      p = 0,
      k = 0,
      l = 0;
    for (const item of komposisi) {
      const ref = bahanList.find((b) => b.id === item.bahan_id);
      if (!ref) continue;
      const faktor = item.takaran_gram / 100;
      kal += ref.kalori_100g * faktor;
      p += ref.protein_100g * faktor;
      k += ref.karbo_100g * faktor;
      l += ref.lemak_100g * faktor;
    }
    return {
      kalori: Math.round(kal),
      protein: Number(p.toFixed(1)),
      karbo: Number(k.toFixed(1)),
      lemak: Number(l.toFixed(1)),
    };
  }, [komposisi, bahanList]);

  const resetMenuForm = () => {
    setEditingMenuId(null);
    setNamaMenu("");
    setKategoriRentang("sedang");
    if (bahanList[0]) {
      setKomposisi([
        {
          bahan_id: bahanList[0].id,
          nama_bahan: bahanList[0].nama_bahan,
          takaran_gram: 150,
          alergen: bahanList[0].alergen,
        },
      ]);
    }
  };

  const handleTambahBaris = () => {
    const first = bahanList[0];
    if (!first) return;
    setKomposisi((prev) => [
      ...prev,
      {
        bahan_id: first.id,
        nama_bahan: first.nama_bahan,
        takaran_gram: 100,
        alergen: first.alergen,
      },
    ]);
  };

  const simpanMenuDenganStatus = (status: StatusValidasi) => {
    if (!namaMenu.trim() || komposisi.length === 0) return;
    const range = RENTANG_KALORI[kategoriRentang];
    const payload = {
      chef_nama: user?.nama || "Chef Budi",
      nama_menu: namaMenu.trim(),
      total_kalori: ringkasanGizi.kalori,
      protein: ringkasanGizi.protein,
      karbohidrat: ringkasanGizi.karbo,
      lemak: ringkasanGizi.lemak,
      status_validasi: status,
      komposisi,
    };

    if (editingMenuId !== null) {
      updateMenu(editingMenuId, payload, range.min, range.max);
      showFeedback(
        status === "Draft"
          ? `Draft menu "${payload.nama_menu}" diperbarui.`
          : `Revisi menu "${payload.nama_menu}" diajukan ke Ketua SPPG.`
      );
    } else {
      addMenu(payload, range.min, range.max);
      showFeedback(
        status === "Draft"
          ? `Menu "${payload.nama_menu}" disimpan sebagai Draft.`
          : `Menu "${payload.nama_menu}" diajukan untuk validasi Ketua SPPG.`
      );
    }
    resetMenuForm();
  };

  const handleAjukanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    simpanMenuDenganStatus("Menunggu Validasi");
  };

  const handleMulaiEdit = (menuId: number) => {
    const target = menus.find((m) => m.id === menuId);
    if (!target) return;
    const rule = rules.find((r) => r.hasil_menu_id === menuId);
    setEditingMenuId(target.id);
    setNamaMenu(target.nama_menu);
    setKategoriRentang(rule ? detectRentang(rule.min_kalori) : "sedang");
    setKomposisi(target.komposisi.length > 0 ? target.komposisi : []);
  };

  const handleTambahBahan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!namaBahanBaru.trim()) return;
    addBahan({
      nama_bahan: namaBahanBaru.trim(),
      kalori_100g: kalBahanBaru,
      protein_100g: proteinBahanBaru,
      karbo_100g: karboBahanBaru,
      lemak_100g: lemakBahanBaru,
      alergen: alergenBaru,
    });
    showFeedback(`Bahan "${namaBahanBaru.trim()}" ditambahkan ke daftar referensi.`);
    setNamaBahanBaru("");
    setKalBahanBaru(100);
    setProteinBahanBaru(10);
    setKarboBahanBaru(10);
    setLemakBahanBaru(2);
    setAlergenBaru("Tidak Ada");
  };

  return (
    <AppShell
      title="Portal Chef: Kelola Menu & Bahan Makanan"
      subtitle="Susun komposisi bahan, kalkulasi gizi otomatis, simpan draft, atau revisi catatan Ketua SPPG"
      allowedRoles={["chef"]}
    >
      {feedback && (
        <div
          role="status"
          className="bg-[#ECFDF5] border border-[#BBF7D0] text-[#14532D] rounded-xl px-4 py-3 text-xs font-semibold"
        >
          {feedback}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        {/* Form Susun / Edit Menu */}
        <form
          onSubmit={handleAjukanSubmit}
          className="bg-white border border-[#E5E0D5] rounded-2xl p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold text-sm text-[#0F172A]">
              {editingMenuId !== null ? "Revisi / Edit Menu" : "Susun Menu Baru"}
            </h2>
            {editingMenuId !== null && (
              <button
                type="button"
                onClick={resetMenuForm}
                className="min-h-[36px] inline-flex items-center gap-1 text-xs font-semibold text-[#C2410C] hover:underline"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Batal Edit</span>
              </button>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="nama-menu"
                className="block text-xs font-semibold text-[#0F172A] mb-1.5"
              >
                Nama Menu
              </label>
              <input
                id="nama-menu"
                type="text"
                required
                value={namaMenu}
                onChange={(e) => setNamaMenu(e.target.value)}
                placeholder="Contoh: Pepes Tahu & Nasi Merah"
                className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-3 py-2 text-xs sm:text-sm text-[#0F172A] bg-white focus:border-[#14532D]"
              />
            </div>
            <div>
              <label
                htmlFor="kategori-rule"
                className="block text-xs font-semibold text-[#0F172A] mb-1.5"
              >
                Target Kategori Kalori Rule
              </label>
              <select
                id="kategori-rule"
                value={kategoriRentang}
                onChange={(e) => setKategoriRentang(e.target.value as KategoriRentang)}
                className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-3 py-2 text-xs sm:text-sm text-[#0F172A] bg-white focus:border-[#14532D]"
              >
                {Object.entries(RENTANG_KALORI).map(([key, val]) => (
                  <option key={key} value={key}>
                    {val.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#0F172A]">
                Komposisi Bahan ({komposisi.length})
              </span>
              <button
                type="button"
                onClick={handleTambahBaris}
                disabled={bahanList.length === 0}
                className="min-h-[40px] inline-flex items-center gap-1 px-2.5 text-xs font-bold text-[#14532D] hover:underline disabled:opacity-50"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tambah Baris Bahan</span>
              </button>
            </div>

            {komposisi.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-[1fr_92px_44px] gap-2 items-end"
              >
                <div>
                  <label
                    htmlFor={`bahan-select-${idx}`}
                    className="block text-xs text-[#475569] mb-1"
                  >
                    Bahan #{idx + 1}
                  </label>
                  <select
                    id={`bahan-select-${idx}`}
                    value={row.bahan_id}
                    onChange={(e) => {
                      const b = bahanList.find((x) => x.id === Number(e.target.value));
                      if (!b) return;
                      setKomposisi((prev) =>
                        prev.map((item, i) =>
                          i === idx
                            ? {
                                ...item,
                                bahan_id: b.id,
                                nama_bahan: b.nama_bahan,
                                alergen: b.alergen,
                              }
                            : item
                        )
                      );
                    }}
                    className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-2.5 py-2 text-xs text-[#0F172A] bg-white"
                  >
                    {bahanList.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.nama_bahan} ({b.alergen})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor={`takaran-${idx}`}
                    className="block text-xs text-[#475569] mb-1"
                  >
                    Gram
                  </label>
                  <input
                    id={`takaran-${idx}`}
                    type="number"
                    min={10}
                    value={row.takaran_gram}
                    onChange={(e) =>
                      setKomposisi((prev) =>
                        prev.map((item, i) =>
                          i === idx
                            ? { ...item, takaran_gram: Number(e.target.value) }
                            : item
                        )
                      )
                    }
                    className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-2.5 py-2 text-xs tabular-nums text-[#0F172A] bg-white"
                  />
                </div>
                <button
                  type="button"
                  disabled={komposisi.length <= 1}
                  onClick={() =>
                    setKomposisi((prev) => prev.filter((_, i) => i !== idx))
                  }
                  aria-label={`Hapus baris bahan ${row.nama_bahan}`}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-800 hover:bg-red-100 disabled:opacity-40"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-[#ECFDF5] border border-[#BBF7D0] rounded-xl p-3.5 text-xs text-[#14532D] tabular-nums">
            Perkiraan Gizi Otomatis: <strong>{ringkasanGizi.kalori} kkal</strong> · Protein{" "}
            {ringkasanGizi.protein}g · Karbo {ringkasanGizi.karbo}g · Lemak{" "}
            {ringkasanGizi.lemak}g
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={!namaMenu.trim() || komposisi.length === 0}
              onClick={() => simpanMenuDenganStatus("Draft")}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#D6D3CD] bg-[#FAF8F4] text-[#0F172A] text-xs font-semibold hover:bg-[#F1EFEA] disabled:opacity-50"
            >
              Simpan Draft
            </button>
            <button
              type="submit"
              disabled={!namaMenu.trim() || komposisi.length === 0}
              className="flex-1 min-h-[44px] bg-[#14532D] hover:bg-[#166534] disabled:opacity-50 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-colors"
            >
              {editingMenuId !== null
                ? "Simpan & Ajukan Ulang"
                : "Simpan & Ajukan ke Ketua SPPG"}
            </button>
          </div>
        </form>

        {/* Daftar Menu & Form Bahan */}
        <div className="space-y-6">
          <section className="bg-white border border-[#E5E0D5] rounded-2xl p-5">
            <h2 className="font-bold text-sm text-[#0F172A] mb-3">
              Daftar Menu ({menus.length})
            </h2>
            {menus.length > 0 ? (
              <div className="space-y-2.5">
                {menus.map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-wrap items-center justify-between gap-3 border border-[#E5E0D5] bg-[#FAF8F4] rounded-xl p-3.5 text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#0F172A]">{m.nama_menu}</span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-semibold text-xs ${
                            m.status_validasi === "Valid"
                              ? "bg-[#ECFDF5] text-[#14532D] border border-[#BBF7D0]"
                              : m.status_validasi === "Perlu Perbaikan"
                              ? "bg-red-50 text-red-800 border border-red-200"
                              : m.status_validasi === "Draft"
                              ? "bg-slate-100 text-[#475569] border border-[#D6D3CD]"
                              : "bg-amber-50 text-amber-900 border border-amber-200"
                          }`}
                        >
                          {m.status_validasi}
                        </span>
                      </div>
                      <div className="text-[#475569] tabular-nums mt-1">
                        {m.total_kalori} kkal · P {m.protein}g · K {m.karbohidrat}g · L {m.lemak}g
                      </div>
                      {m.catatan_validasi && (
                        <div className="text-xs text-[#C2410C] font-medium mt-1">
                          Catatan Ketua: {m.catatan_validasi}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleMulaiEdit(m.id)}
                        aria-label={`Edit menu ${m.nama_menu}`}
                        className="min-h-[38px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D6D3CD] bg-white text-[#0F172A] font-semibold hover:bg-[#ECFDF5] hover:text-[#14532D]"
                      >
                        <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteMenu(m.id);
                          showFeedback(`Menu "${m.nama_menu}" dihapus.`);
                        }}
                        aria-label={`Hapus menu ${m.nama_menu}`}
                        className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-800 hover:bg-red-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#475569]">
                Belum ada menu terdaftar. Gunakan formulir di sebelah kiri untuk menyusun menu pertama.
              </p>
            )}
          </section>

          {/* Kelola Bahan Makanan */}
          <form
            onSubmit={handleTambahBahan}
            className="bg-white border border-[#E5E0D5] rounded-2xl p-5 space-y-4"
          >
            <h2 className="font-bold text-sm text-[#0F172A]">
              Tambah Bahan Makanan Baru (per 100g)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="bahan-nama"
                  className="block text-xs font-semibold text-[#0F172A] mb-1"
                >
                  Nama Bahan
                </label>
                <input
                  id="bahan-nama"
                  type="text"
                  required
                  placeholder="Contoh: Tempe Kedelai"
                  value={namaBahanBaru}
                  onChange={(e) => setNamaBahanBaru(e.target.value)}
                  className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-3 py-2 text-xs text-[#0F172A] bg-white"
                />
              </div>
              <div>
                <label
                  htmlFor="bahan-alergen"
                  className="block text-xs font-semibold text-[#0F172A] mb-1"
                >
                  Kategori Alergen
                </label>
                <select
                  id="bahan-alergen"
                  value={alergenBaru}
                  onChange={(e) => setAlergenBaru(e.target.value)}
                  className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-3 py-2 text-xs text-[#0F172A] bg-white"
                >
                  <option value="Tidak Ada">Tidak Ada</option>
                  {DAFTAR_ALERGEN.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div>
                <label
                  htmlFor="bahan-kalori"
                  className="block text-xs font-semibold text-[#475569] mb-1"
                >
                  Kalori (kkal)
                </label>
                <input
                  id="bahan-kalori"
                  type="number"
                  min={1}
                  value={kalBahanBaru}
                  onChange={(e) => setKalBahanBaru(Number(e.target.value))}
                  className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-2.5 py-2 text-xs tabular-nums bg-white"
                />
              </div>
              <div>
                <label
                  htmlFor="bahan-protein"
                  className="block text-xs font-semibold text-[#475569] mb-1"
                >
                  Protein (g)
                </label>
                <input
                  id="bahan-protein"
                  type="number"
                  min={0}
                  step="0.1"
                  value={proteinBahanBaru}
                  onChange={(e) => setProteinBahanBaru(Number(e.target.value))}
                  className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-2.5 py-2 text-xs tabular-nums bg-white"
                />
              </div>
              <div>
                <label
                  htmlFor="bahan-karbo"
                  className="block text-xs font-semibold text-[#475569] mb-1"
                >
                  Karbo (g)
                </label>
                <input
                  id="bahan-karbo"
                  type="number"
                  min={0}
                  step="0.1"
                  value={karboBahanBaru}
                  onChange={(e) => setKarboBahanBaru(Number(e.target.value))}
                  className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-2.5 py-2 text-xs tabular-nums bg-white"
                />
              </div>
              <div>
                <label
                  htmlFor="bahan-lemak"
                  className="block text-xs font-semibold text-[#475569] mb-1"
                >
                  Lemak (g)
                </label>
                <input
                  id="bahan-lemak"
                  type="number"
                  min={0}
                  step="0.1"
                  value={lemakBahanBaru}
                  onChange={(e) => setLemakBahanBaru(Number(e.target.value))}
                  className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-2.5 py-2 text-xs tabular-nums bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="min-h-[44px] bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors"
            >
              Simpan Bahan ke Referensi
            </button>

            <div className="pt-3 border-t border-[#E5E0D5]">
              <div className="text-xs font-semibold text-[#475569] mb-2">
                Referensi Bahan Tersedia ({bahanList.length})
              </div>
              {bahanList.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {bahanList.map((b) => (
                    <span
                      key={b.id}
                      className="inline-flex items-center gap-1.5 text-xs bg-[#FAF8F4] border border-[#E5E0D5] rounded-lg px-2.5 py-1.5 text-[#0F172A]"
                    >
                      <span>
                        {b.nama_bahan} ({b.kalori_100g} kkal)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          deleteBahan(b.id);
                          showFeedback(`Bahan "${b.nama_bahan}" dihapus.`);
                        }}
                        aria-label={`Hapus bahan ${b.nama_bahan}`}
                        className="text-red-700 hover:text-red-900 font-bold px-1"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#475569]">Belum ada bahan referensi.</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </AppShell>
  );
}
