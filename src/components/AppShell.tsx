"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "@/components/BrandLogo";
import { UserRole } from "@/types/sppg";
import {
  ClipboardCheck,
  HeartPulse,
  Home,
  LogOut,
  Menu,
  RefreshCw,
  Salad,
  ShieldAlert,
  UtensilsCrossed,
  X,
} from "lucide-react";

const ROLE_LABELS: Record<UserRole, string> = {
  ahli_gizi: "Ahli Gizi",
  chef: "Chef",
  ketua_sppg: "Ketua SPPG",
};

const ROLE_HOME: Record<UserRole, string> = {
  ahli_gizi: "/dashboard/ahli-gizi",
  chef: "/dashboard/chef",
  ketua_sppg: "/dashboard/ketua",
};

export function AppShell({
  title,
  subtitle,
  actions,
  allowedRoles,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  allowedRoles?: UserRole[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, supabaseReady, loadingData, dataError, retryLoadData } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { href: "/", label: "Beranda", icon: Home, roles: ["ahli_gizi", "chef", "ketua_sppg"] as UserRole[] },
    { href: "/dashboard/ahli-gizi", label: "Rekomendasi Menu", icon: HeartPulse, roles: ["ahli_gizi"] as UserRole[] },
    { href: "/dashboard/chef", label: "Kelola Menu & Bahan", icon: UtensilsCrossed, roles: ["chef"] as UserRole[] },
    { href: "/dashboard/ketua", label: "Validasi Menu", icon: ClipboardCheck, roles: ["ketua_sppg"] as UserRole[] },
    { href: "/dashboard/gizi", label: "Informasi Nilai Gizi", icon: Salad, roles: ["ahli_gizi", "chef", "ketua_sppg"] as UserRole[] },
  ].filter((item) => !user || item.roles.includes(user.role));

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const roleMismatch = Boolean(
    allowedRoles && (!user || !allowedRoles.includes(user.role))
  );

  const renderSidebarContent = () => (
    <>
      <div>
        <div className="flex items-center justify-between pb-4 mb-3 border-b border-[#E5E0D5]">
          <Link href="/" className="rounded-lg">
            <BrandLogo subtitle="Sistem Pakar Menu Sehat" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              triggerRef.current?.focus();
            }}
            aria-label="Tutup menu navigasi"
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#475569] hover:bg-slate-100"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="text-xs font-semibold uppercase tracking-wider text-[#57534E] px-3 py-1.5">
          Navigasi {user ? ROLE_LABELS[user.role] : "Tamu"}
        </div>

        <nav className="space-y-1 mt-1" aria-label="Navigasi utama">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`min-h-[44px] flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13.5px] transition-colors ${
                  active
                    ? "bg-[#ECFDF5] text-[#14532D] font-bold border border-[#BBF7D0]"
                    : "text-[#475569] hover:bg-[#FAF8F4] hover:text-[#0F172A] font-medium"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 mt-6 border-t border-[#E5E0D5] space-y-2.5">
        <div className="text-xs px-3 py-1.5 rounded-lg bg-[#FAF8F4] text-[#475569] border border-[#E5E0D5] flex items-center justify-between gap-2">
          <span>Basis Data</span>
          <span className="font-semibold text-[#14532D]">
            {supabaseReady ? "Supabase Live" : "Mode Demo Lokal"}
          </span>
        </div>
        {user ? (
          <div className="flex items-center justify-between gap-2 px-1 pt-1">
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#0F172A] truncate">{user.nama}</div>
              <div className="text-xs text-[#475569]">{ROLE_LABELS[user.role]}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/login");
              }}
              aria-label="Keluar dari akun"
              title="Keluar dari akun"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#475569] hover:bg-slate-100 hover:text-[#0F172A]"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="min-h-[44px] flex items-center justify-center text-xs font-semibold bg-[#14532D] hover:bg-[#166534] text-white py-2.5 rounded-xl transition-colors"
          >
            Masuk Akun
          </Link>
        )}
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0F172A] flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-white border-b border-[#E5E0D5] px-4 h-16 flex items-center justify-between sticky top-0 z-30 no-print">
        <Link href="/">
          <BrandLogo />
        </Link>
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label="Buka menu navigasi"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#E5E0D5] bg-[#FAF8F4] text-[#0F172A]"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile Drawer Backdrop + Panel */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden bg-slate-900/40 backdrop-blur-[1px] no-print"
          onClick={() => {
            setMobileMenuOpen(false);
            triggerRef.current?.focus();
          }}
        >
          <aside
            id="mobile-nav-drawer"
            aria-label="Menu navigasi seluler"
            onClick={(e) => e.stopPropagation()}
            className="w-72 max-w-[85vw] h-full bg-white border-r border-[#E5E0D5] p-4 flex flex-col justify-between overflow-y-auto"
          >
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-[#E5E0D5] flex-col justify-between p-4 shrink-0 no-print">
        {renderSidebarContent()}
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-white/90 border-b border-[#E5E0D5] px-5 md:px-7 py-4 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="min-w-0">
            <h1 className="text-base md:text-lg font-bold text-[#0F172A]">{title}</h1>
            {subtitle && <p className="text-xs text-[#475569] mt-0.5">{subtitle}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
        </header>

        <main className="flex-1 p-4 sm:p-5 md:p-7 space-y-5">
          {loadingData && (
            <div
              role="status"
              className="bg-white border border-[#E5E0D5] rounded-xl px-4 py-3 text-xs text-[#475569] flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4 animate-spin text-[#14532D]" aria-hidden="true" />
              <span>Memuat data bahan dan menu terbaru...</span>
            </div>
          )}

          {dataError && (
            <div
              role="alert"
              className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-xs text-red-900 flex flex-wrap items-center justify-between gap-3"
            >
              <span>{dataError}</span>
              <button
                type="button"
                onClick={retryLoadData}
                className="min-h-[36px] px-3 py-1.5 rounded-lg bg-white border border-red-300 font-semibold text-red-800 hover:bg-red-100"
              >
                Coba Muat Ulang
              </button>
            </div>
          )}

          {roleMismatch ? (
            <section className="max-w-lg bg-white border border-[#E5E0D5] rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-[#C2410C]">
                <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h2 className="font-bold text-sm text-[#0F172A]">
                  Akses Dibatasi Berdasarkan Peran
                </h2>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                {user
                  ? `Anda saat ini masuk sebagai ${ROLE_LABELS[user.role]} (${user.nama}). Halaman ini hanya dapat diakses oleh peran yang sesuai.`
                  : "Silakan masuk terlebih dahulu untuk mengakses halaman operasional SPPG Tapos Depok."}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/login"
                  className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#14532D] hover:bg-[#166534] text-white text-xs font-semibold"
                >
                  Pilih / Ganti Akun
                </Link>
                {user && (
                  <Link
                    href={ROLE_HOME[user.role]}
                    className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-xl border border-[#E5E0D5] bg-[#FAF8F4] text-[#0F172A] text-xs font-semibold"
                  >
                    Ke Dashboard {ROLE_LABELS[user.role]}
                  </Link>
                )}
              </div>
            </section>
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}
