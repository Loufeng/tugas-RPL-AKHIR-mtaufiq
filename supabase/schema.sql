-- Skema Database PostgreSQL (Supabase) — SPPG Tapos Depok
-- Selaras dengan Class Diagram (8 Kelas + Tabel Penghubung menu_bahan)

create table if not exists public.users_profile (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  email text unique not null,
  role text not null check (role in ('ahli_gizi', 'chef', 'ketua_sppg')),
  created_at timestamptz default now()
);

create table if not exists public.bahan_makan (
  id serial primary key,
  nama_bahan text not null,
  kalori_100g integer not null,
  protein_100g numeric(6,2) not null default 0,
  karbo_100g numeric(6,2) not null default 0,
  lemak_100g numeric(6,2) not null default 0,
  alergen text not null default 'Tidak Ada'
);

create table if not exists public.menus (
  id serial primary key,
  chef_nama text not null,
  nama_menu text not null,
  total_kalori integer not null,
  protein numeric(6,2) not null,
  karbohidrat numeric(6,2) not null,
  lemak numeric(6,2) not null,
  status_validasi text not null default 'Menunggu Validasi'
    check (status_validasi in ('Draft', 'Menunggu Validasi', 'Valid', 'Perlu Perbaikan')),
  catatan_validasi text default '',
  created_at timestamptz default now()
);

create table if not exists public.menu_bahan (
  menu_id integer references public.menus(id) on delete cascade,
  bahan_id integer references public.bahan_makan(id) on delete cascade,
  takaran_gram integer not null default 100,
  primary key (menu_id, bahan_id)
);

create table if not exists public.knowledge_base_rules (
  id serial primary key,
  kode_rule text unique not null,
  min_kalori integer not null,
  max_kalori integer not null,
  hasil_menu_id integer references public.menus(id) on delete cascade
);

create table if not exists public.riwayat_rekomendasi (
  id serial primary key,
  ahli_gizi_email text not null,
  target_kalori integer not null,
  kategori text not null,
  alergi_dipilih text[] not null default '{}',
  menu_direkomendasikan text[] not null default '{}',
  created_at timestamptz default now()
);

-- Seed Data Awal SPPG Tapos Depok
insert into public.bahan_makan (nama_bahan, kalori_100g, protein_100g, karbo_100g, lemak_100g, alergen) values
  ('Dada Ayam Tanpa Kulit', 165, 31.0, 0.0, 3.6, 'Tidak Ada'),
  ('Beras Merah', 111, 2.6, 23.0, 0.9, 'Tidak Ada'),
  ('Sayuran Campur', 30, 2.0, 6.0, 0.2, 'Tidak Ada'),
  ('Ikan Kakap Fillet', 100, 20.0, 0.0, 1.3, 'Ikan'),
  ('Bumbu Saus Kacang', 330, 12.0, 20.0, 24.0, 'Kacang'),
  ('Tahu Putih', 76, 8.0, 1.9, 4.8, 'Kedelai'),
  ('Telur Ayam', 155, 13.0, 1.1, 11.0, 'Telur'),
  ('Udang Kupas', 99, 24.0, 0.2, 0.3, 'Seafood');

insert into public.menus (chef_nama, nama_menu, total_kalori, protein, karbohidrat, lemak, status_validasi) values
  ('Chef Budi', 'Ayam Panggang & Nasi Merah', 555, 55.0, 63.5, 7.9, 'Valid'),
  ('Chef Budi', 'Gado-Gado Bumbu Kacang', 499, 29.3, 54.9, 20.7, 'Valid'),
  ('Chef Budi', 'Sup Ikan Kakap & Nasi Merah', 458, 38.5, 63.5, 4.4, 'Valid'),
  ('Chef Budi', 'Tumis Udang Brokoli', 395, 44.3, 52.8, 1.5, 'Valid'),
  ('Chef Budi', 'Sate Ayam Lontong', 508, 51.9, 56.0, 6.0, 'Menunggu Validasi');
