"use client";

import React, { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/context/AppContext";
import { StatusValidasi } from "@/types/sppg";

type FilterStatus = "Semua" | StatusValidasi;

const STATUS_TABS: FilterStatus[] = [
  "Semua",
  "Menunggu Validasi",
  "Perlu Perbaikan",
  "Valid",
  "Draft",
];

const RULE_PRESETS = [
  { label: "Rendah (500 - 1.499 kkal)", min: 500, max: 1499 },
  { label: "Sedang (1.500 - 2.200 kkal)", min: 1500, max: 2200 },
  { label: "Tinggi (2.201 - 5.000 kkal)", min: 2201, max: 5000 },
];

export default function KetuaSppgPage() {
  const { menus, rules, updateMenuStatus, updateRuleRange } = useApp();
  const [catatanMap, setCatatanMap] = useState<Record<number, string>>({});
  const [activeTab, setActiveTab] = useState<FilterStatus>("Semua");
  const [feedback, setFeedback] = useState("");

  const counts = useMemo(() => {
    const map: Record<FilterStatus, number> = {
      Semua: menus.length,
      "Menunggu Validasi": 0,
      "Perlu Perbaikan": 0,
      Valid: 0,
      Draft: 0,
    };
    for (const m of menus) {
      map[m.status_validasi] += 1;
    }
    return map;
  }, [menus]);

  const filteredMenus = useMemo(() => {
    if (activeTab === "Semua") return menus;
    return menus.filter((m) => m.status_validasi === activeTab);
  }, [menus, activeTab]);

  const handleDecision = (id: number, namaMenu: string, status: StatusValidasi, defaultNote: string) => {
    const note = catatanMap[id]?.trim() || defaultNote;
    updateMenuStatus(id, status, note);
    setFeedback(
      status === "Valid"
        ? `Menu "${namaMenu}" disetujui dan aktif di knowledge base.`
        : `Menu "${namaMenu}" dikembalikan ke Chef dengan catatan perbaikan.`
    );
    setTimeout(() => setFeedback(""), 3200);
  };

  return (
    <AppShell
      title="Portal Ketua SPPG: Validasi Kelayakan Menu"
      subtitle="Periksa komposisi bahan, alergen, rentang aturan kalori, dan nilai gizi sebelum menu aktif"
      allowedRoles={["ketua_sppg"]}
    >
      {feedback && (
        <div
          role="status"
          className="bg-[#ECFDF5] border border-[#BBF7D0] text-[#14532D] rounded-xl px-4 py-3 text-xs font-semibold"
        >
          {feedback}
        </div>
      )}

      {/* Filter Tabs */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter status validasi menu"
      >
        {STATUS_TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab)}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                active
                  ? "bg-[#14532D] text-white border-[#14532D]"
                  : "bg-white text-[#475569] border-[#E5E0D5] hover:text-[#0F172A]"
              }`}
            >
              {tab} ({counts[tab]})
            </button>
          );
        })}
      </div>

      {filteredMenus.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-4">
          {filteredMenus.map((m) => {
            const rule = rules.find((r) => r.hasil_menu_id === m.id);
            const currentRangeKey = rule
              ? `${rule.min_kalori}-${rule.max_kalori}`
              : "1500-2200";

            return (
              <article
                key={m.id}
                className="bg-white border border-[#E5E0D5] rounded-2xl p-5 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-bold text-sm text-[#0F172A]">{m.nama_menu}</h2>
                    <div className="text-xs text-[#475569] mt-0.5">
                      Disusun oleh {m.chef_nama} {rule ? `· ${rule.kode_rule}` : ""}
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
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

                <div className="text-xs text-[#0F172A] bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl px-3.5 py-2.5 tabular-nums">
                  <strong>{m.total_kalori} kkal</strong> · Protein {m.protein}g · Karbo{" "}
                  {m.karbohidrat}g · Lemak {m.lemak}g
                </div>

                <div className="text-xs text-[#475569] leading-relaxed">
                  <strong className="text-[#0F172A]">Komposisi:</strong>{" "}
                  {m.komposisi
                    .map(
                      (k) =>
                        `${k.nama_bahan} (${k.takaran_gram}g${
                          k.alergen !== "Tidak Ada" ? `, Alergen: ${k.alergen}` : ""
                        })`
                    )
                    .join("; ")}
                </div>

                {rule && (
                  <div>
                    <label
                      htmlFor={`rule-range-${m.id}`}
                      className="block text-xs font-semibold text-[#0F172A] mb-1"
                    >
                      Rentang Target Kalori Knowledge Base
                    </label>
                    <select
                      id={`rule-range-${m.id}`}
                      value={currentRangeKey}
                      onChange={(e) => {
                        const [min, max] = e.target.value.split("-").map(Number);
                        updateRuleRange(m.id, min, max);
                        setFeedback(
                          `Rentang kalori aturan ${rule.kode_rule} (${m.nama_menu}) diperbarui.`
                        );
                        setTimeout(() => setFeedback(""), 2800);
                      }}
                      className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-3 py-2 text-xs text-[#0F172A] bg-white"
                    >
                      {RULE_PRESETS.map((p) => (
                        <option key={p.label} value={`${p.min}-${p.max}`}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor={`catatan-${m.id}`}
                    className="block text-xs font-semibold text-[#0F172A] mb-1"
                  >
                    Catatan Validasi / Alasan Penolakan
                  </label>
                  <input
                    id={`catatan-${m.id}`}
                    type="text"
                    placeholder="Tulis catatan kelayakan atau revisi..."
                    value={catatanMap[m.id] ?? m.catatan_validasi ?? ""}
                    onChange={(e) =>
                      setCatatanMap((prev) => ({ ...prev, [m.id]: e.target.value }))
                    }
                    className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-3 py-2 text-xs text-[#0F172A] bg-white"
                  />
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      handleDecision(m.id, m.nama_menu, "Valid", "Layak konsumsi")
                    }
                    className="flex-1 min-h-[44px] bg-[#14532D] hover:bg-[#166534] text-white text-xs font-semibold px-3 py-2 rounded-xl transition-colors"
                  >
                    Setujui Menu
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleDecision(
                        m.id,
                        m.nama_menu,
                        "Perlu Perbaikan",
                        "Perlu penyesuaian komposisi"
                      )
                    }
                    className="flex-1 min-h-[44px] bg-red-50 border border-red-200 text-red-800 text-xs font-semibold px-3 py-2 rounded-xl hover:bg-red-100 transition-colors"
                  >
                    Tolak / Perbaiki
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-[#E5E0D5] rounded-2xl p-6 text-xs text-[#475569]">
          Tidak ada menu dengan status &quot;{activeTab}&quot; saat ini.
        </div>
      )}
    </AppShell>
  );
}
