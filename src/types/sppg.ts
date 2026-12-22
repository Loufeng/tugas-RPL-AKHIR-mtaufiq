export type UserRole = "ahli_gizi" | "chef" | "ketua_sppg";

export interface UserSession {
  nama: string;
  email: string;
  role: UserRole;
}

export interface BahanMakan {
  id: number;
  nama_bahan: string;
  kalori_100g: number;
  protein_100g: number;
  karbo_100g: number;
  lemak_100g: number;
  alergen: string;
}

export interface KomposisiItem {
  bahan_id: number;
  nama_bahan: string;
  takaran_gram: number;
  alergen: string;
}

export type StatusValidasi =
  | "Draft"
  | "Menunggu Validasi"
  | "Valid"
  | "Perlu Perbaikan";

export interface MenuItem {
  id: number;
  chef_nama: string;
  nama_menu: string;
  total_kalori: number;
  protein: number;
  karbohidrat: number;
  lemak: number;
  status_validasi: StatusValidasi;
  catatan_validasi?: string;
  komposisi: KomposisiItem[];
}

export interface KnowledgeBaseRule {
  id: number;
  kode_rule: string;
  min_kalori: number;
  max_kalori: number;
  hasil_menu_id: number;
}

export interface TraceLog {
  kode_rule: string;
  menu_nama: string;
  status: "DIREKOMENDASIKAN" | "DIELIMINASI" | "DILEWATI";
  alasan: string;
}

export interface HasilRekomendasi {
  kategori: "Rendah" | "Sedang" | "Tinggi";
  rekomendasi: Array<{ rule: KnowledgeBaseRule; menu: MenuItem }>;
  dieliminasiAlergi: Array<{ rule: KnowledgeBaseRule; menu: MenuItem; alergen: string[] }>;
  jejak: TraceLog[];
}

export interface RiwayatItem {
  id: number;
  tanggal: string;
  target_kalori: number;
  kategori: string;
  alergi: string[];
  menu_hasil: string[];
}
