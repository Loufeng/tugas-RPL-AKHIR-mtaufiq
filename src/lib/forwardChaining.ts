import { HasilRekomendasi, KnowledgeBaseRule, MenuItem, TraceLog } from "@/types/sppg";

export function kategoriKalori(targetKalori: number): "Rendah" | "Sedang" | "Tinggi" {
  if (targetKalori < 1500) return "Rendah";
  if (targetKalori <= 2200) return "Sedang";
  return "Tinggi";
}

export function deteksiAlergenMenu(menu: MenuItem, alergiDipilih: string[]): string[] {
  if (!alergiDipilih.length) return [];
  const lowerAlergi = alergiDipilih.map((a) => a.toLowerCase());
  const ditemukan = new Set<string>();
  for (const item of menu.komposisi) {
    const al = item.alergen.toLowerCase();
    if (al !== "tidak ada" && lowerAlergi.some((a) => al.includes(a) || a.includes(al))) {
      ditemukan.add(item.alergen);
    }
  }
  return Array.from(ditemukan);
}

export function prosesForwardChaining(
  targetKalori: number,
  alergiDipilih: string[],
  menus: MenuItem[],
  rules: KnowledgeBaseRule[]
): HasilRekomendasi {
  if (targetKalori < 500 || targetKalori > 5000 || Number.isNaN(targetKalori)) {
    throw new Error("Target kalori harus berada antara 500 dan 5000 kkal.");
  }

  const kategori = kategoriKalori(targetKalori);
  const menuMap = new Map(menus.map((m) => [m.id, m]));
  const rekomendasi: Array<{ rule: KnowledgeBaseRule; menu: MenuItem }> = [];
  const dieliminasiAlergi: Array<{ rule: KnowledgeBaseRule; menu: MenuItem; alergen: string[] }> = [];
  const jejak: TraceLog[] = [];

  for (const rule of rules) {
    const menu = menuMap.get(rule.hasil_menu_id);
    if (!menu) continue;

    const dalamRentang = targetKalori >= rule.min_kalori && targetKalori <= rule.max_kalori;
    if (!dalamRentang) {
      jejak.push({
        kode_rule: rule.kode_rule,
        menu_nama: menu.nama_menu,
        status: "DILEWATI",
        alasan: `Rentang ${rule.min_kalori}-${rule.max_kalori} kkal tidak cocok dengan ${targetKalori} kkal`,
      });
      continue;
    }

    if (menu.status_validasi !== "Valid") {
      jejak.push({
        kode_rule: rule.kode_rule,
        menu_nama: menu.nama_menu,
        status: "DILEWATI",
        alasan: `Status menu "${menu.status_validasi}" (belum disetujui Ketua SPPG)`,
      });
      continue;
    }

    const alergenTerkandung = deteksiAlergenMenu(menu, alergiDipilih);
    if (alergenTerkandung.length > 0) {
      dieliminasiAlergi.push({ rule, menu, alergen: alergenTerkandung });
      jejak.push({
        kode_rule: rule.kode_rule,
        menu_nama: menu.nama_menu,
        status: "DIELIMINASI",
        alasan: `Mengandung alergen: ${alergenTerkandung.join(", ")}`,
      });
      continue;
    }

    rekomendasi.push({ rule, menu });
    jejak.push({
      kode_rule: rule.kode_rule,
      menu_nama: menu.nama_menu,
      status: "DIREKOMENDASIKAN",
      alasan: `Rentang ${rule.min_kalori}-${rule.max_kalori} kkal cocok, menu Valid, dan bebas alergen`,
    });
  }

  return { kategori, rekomendasi, dieliminasiAlergi, jejak };
}
