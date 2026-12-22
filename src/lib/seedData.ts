import { BahanMakan, KnowledgeBaseRule, MenuItem, UserSession } from "@/types/sppg";

export const DEMO_USERS: Record<string, UserSession> = {
  ahli_gizi: {
    nama: "Dr. Sari",
    email: "sari@sppg-tapos.id",
    role: "ahli_gizi",
  },
  chef: {
    nama: "Chef Budi",
    email: "budi@sppg-tapos.id",
    role: "chef",
  },
  ketua_sppg: {
    nama: "Hendra",
    email: "hendra@sppg-tapos.id",
    role: "ketua_sppg",
  },
};

export const DAFTAR_ALERGEN = [
  "Kacang",
  "Seafood",
  "Ikan",
  "Telur",
  "Susu",
  "Kedelai",
];

export const INITIAL_BAHAN: BahanMakan[] = [
  { id: 701, nama_bahan: "Dada Ayam Tanpa Kulit", kalori_100g: 165, protein_100g: 31, karbo_100g: 0, lemak_100g: 3.6, alergen: "Tidak Ada" },
  { id: 702, nama_bahan: "Beras Merah", kalori_100g: 111, protein_100g: 2.6, karbo_100g: 23, lemak_100g: 0.9, alergen: "Tidak Ada" },
  { id: 703, nama_bahan: "Sayuran Campur", kalori_100g: 30, protein_100g: 2, karbo_100g: 6, lemak_100g: 0.2, alergen: "Tidak Ada" },
  { id: 704, nama_bahan: "Ikan Kakap Fillet", kalori_100g: 100, protein_100g: 20, karbo_100g: 0, lemak_100g: 1.3, alergen: "Ikan" },
  { id: 705, nama_bahan: "Bumbu Saus Kacang", kalori_100g: 330, protein_100g: 12, karbo_100g: 20, lemak_100g: 24, alergen: "Kacang" },
  { id: 706, nama_bahan: "Tahu Putih", kalori_100g: 76, protein_100g: 8, karbo_100g: 1.9, lemak_100g: 4.8, alergen: "Kedelai" },
  { id: 707, nama_bahan: "Udang Kupas", kalori_100g: 99, protein_100g: 24, karbo_100g: 0.2, lemak_100g: 0.3, alergen: "Seafood" },
  { id: 708, nama_bahan: "Telur Ayam", kalori_100g: 155, protein_100g: 13, karbo_100g: 1.1, lemak_100g: 11, alergen: "Telur" },
  { id: 709, nama_bahan: "Susu UHT Rendah Lemak", kalori_100g: 42, protein_100g: 3.4, karbo_100g: 5.0, lemak_100g: 1.0, alergen: "Susu" },
];

export const INITIAL_MENUS: MenuItem[] = [
  {
    id: 301,
    chef_nama: "Chef Budi",
    nama_menu: "Ayam Panggang & Nasi Merah",
    total_kalori: 555,
    protein: 55.0,
    karbohidrat: 63.5,
    lemak: 7.9,
    status_validasi: "Valid",
    catatan_validasi: "Gizi seimbang & higienis",
    komposisi: [
      { bahan_id: 701, nama_bahan: "Dada Ayam Tanpa Kulit", takaran_gram: 150, alergen: "Tidak Ada" },
      { bahan_id: 702, nama_bahan: "Beras Merah", takaran_gram: 250, alergen: "Tidak Ada" },
      { bahan_id: 703, nama_bahan: "Sayuran Campur", takaran_gram: 100, alergen: "Tidak Ada" },
    ],
  },
  {
    id: 302,
    chef_nama: "Chef Budi",
    nama_menu: "Gado-Gado Bumbu Kacang",
    total_kalori: 499,
    protein: 29.3,
    karbohidrat: 54.9,
    lemak: 20.7,
    status_validasi: "Valid",
    catatan_validasi: "Layak konsumsi",
    komposisi: [
      { bahan_id: 706, nama_bahan: "Tahu Putih", takaran_gram: 100, alergen: "Kedelai" },
      { bahan_id: 705, nama_bahan: "Bumbu Saus Kacang", takaran_gram: 80, alergen: "Kacang" },
      { bahan_id: 703, nama_bahan: "Sayuran Campur", takaran_gram: 150, alergen: "Tidak Ada" },
    ],
  },
  {
    id: 303,
    chef_nama: "Chef Budi",
    nama_menu: "Sup Ikan Kakap & Nasi Merah",
    total_kalori: 458,
    protein: 38.5,
    karbohidrat: 63.5,
    lemak: 4.4,
    status_validasi: "Valid",
    catatan_validasi: "Protein tinggi & rendah lemak",
    komposisi: [
      { bahan_id: 704, nama_bahan: "Ikan Kakap Fillet", takaran_gram: 150, alergen: "Ikan" },
      { bahan_id: 702, nama_bahan: "Beras Merah", takaran_gram: 250, alergen: "Tidak Ada" },
      { bahan_id: 703, nama_bahan: "Sayuran Campur", takaran_gram: 100, alergen: "Tidak Ada" },
    ],
  },
  {
    id: 304,
    chef_nama: "Chef Budi",
    nama_menu: "Tumis Udang Brokoli",
    total_kalori: 395,
    protein: 44.3,
    karbohidrat: 52.8,
    lemak: 1.5,
    status_validasi: "Valid",
    komposisi: [
      { bahan_id: 707, nama_bahan: "Udang Kupas", takaran_gram: 150, alergen: "Seafood" },
      { bahan_id: 702, nama_bahan: "Beras Merah", takaran_gram: 200, alergen: "Tidak Ada" },
      { bahan_id: 703, nama_bahan: "Sayuran Campur", takaran_gram: 120, alergen: "Tidak Ada" },
    ],
  },
  {
    id: 305,
    chef_nama: "Chef Budi",
    nama_menu: "Nasi Ayam Goreng Telur",
    total_kalori: 740,
    protein: 62.0,
    karbohidrat: 78.0,
    lemak: 18.2,
    status_validasi: "Valid",
    komposisi: [
      { bahan_id: 701, nama_bahan: "Dada Ayam Tanpa Kulit", takaran_gram: 180, alergen: "Tidak Ada" },
      { bahan_id: 708, nama_bahan: "Telur Ayam", takaran_gram: 60, alergen: "Telur" },
      { bahan_id: 702, nama_bahan: "Beras Merah", takaran_gram: 280, alergen: "Tidak Ada" },
    ],
  },
  {
    id: 306,
    chef_nama: "Chef Budi",
    nama_menu: "Sate Ayam Lontong",
    total_kalori: 508,
    protein: 51.9,
    karbohidrat: 56.0,
    lemak: 6.0,
    status_validasi: "Menunggu Validasi",
    komposisi: [
      { bahan_id: 701, nama_bahan: "Dada Ayam Tanpa Kulit", takaran_gram: 150, alergen: "Tidak Ada" },
      { bahan_id: 702, nama_bahan: "Beras Merah", takaran_gram: 200, alergen: "Tidak Ada" },
    ],
  },
];

export const INITIAL_RULES: KnowledgeBaseRule[] = [
  { id: 401, kode_rule: "R-FC-01", min_kalori: 1500, max_kalori: 2200, hasil_menu_id: 301 },
  { id: 402, kode_rule: "R-FC-02", min_kalori: 1500, max_kalori: 2200, hasil_menu_id: 302 },
  { id: 403, kode_rule: "R-FC-03", min_kalori: 1500, max_kalori: 2200, hasil_menu_id: 303 },
  { id: 404, kode_rule: "R-FC-04", min_kalori: 500, max_kalori: 1499, hasil_menu_id: 304 },
  { id: 405, kode_rule: "R-FC-05", min_kalori: 2201, max_kalori: 5000, hasil_menu_id: 305 },
  { id: 406, kode_rule: "R-FC-06", min_kalori: 1500, max_kalori: 2200, hasil_menu_id: 306 },
];
