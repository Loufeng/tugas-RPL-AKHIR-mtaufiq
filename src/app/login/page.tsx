"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "@/components/BrandLogo";
import { UserRole } from "@/types/sppg";

export default function LoginPage() {
  const router = useRouter();
  const { loginDemo } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const redirectByRole = (role: UserRole) => {
    if (role === "ahli_gizi") router.push("/dashboard/ahli-gizi");
    else if (role === "chef") router.push("/dashboard/chef");
    else router.push("/dashboard/ketua");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (email === "sari@sppg-tapos.id" && password === "sari123") {
      loginDemo("ahli_gizi");
      redirectByRole("ahli_gizi");
    } else if (email === "budi@sppg-tapos.id" && password === "budi123") {
      loginDemo("chef");
      redirectByRole("chef");
    } else if (email === "hendra@sppg-tapos.id" && password === "hendra123") {
      loginDemo("ketua_sppg");
      redirectByRole("ketua_sppg");
    } else {
      setError("Email atau kata sandi tidak cocok. Gunakan salah satu akses cepat demo di bawah.");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col items-center justify-center p-4">
      <main className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white border border-[#E5E0D5] rounded-2xl p-6 sm:p-7 shadow-[0_12px_30px_-16px_rgba(15,23,42,0.12)]"
        >
          <div className="flex items-center justify-between gap-3 mb-6">
            <BrandLogo subtitle="Masuk sesuai peran pengguna" />
            <Link
              href="/"
              className="min-h-[44px] inline-flex items-center text-xs font-semibold text-[#475569] hover:text-[#0F172A] px-2"
            >
              Beranda
            </Link>
          </div>

          <h1 className="text-lg font-bold text-[#0F172A] mb-1">Masuk ke Sistem</h1>
          <p className="text-xs text-[#475569] mb-5">
            Akses dashboard Ahli Gizi, Chef, atau Ketua SPPG Tapos Depok.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-[#0F172A] mb-1.5"
              >
                Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@sppg-tapos.id"
                className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-3.5 py-2 text-sm text-[#0F172A] bg-white focus:border-[#14532D]"
              />
            </div>
            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-[#0F172A] mb-1.5"
              >
                Kata Sandi
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full min-h-[44px] border border-[#D6D3CD] rounded-xl px-3.5 py-2 text-sm text-[#0F172A] bg-white focus:border-[#14532D]"
              />
            </div>
            {error && (
              <div
                role="alert"
                className="text-xs text-red-800 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
              >
                {error}
              </div>
            )}
            <button
              type="submit"
              className="w-full min-h-[44px] bg-[#14532D] hover:bg-[#166534] text-white font-semibold text-sm py-2.5 rounded-xl transition-colors"
            >
              Masuk ke Dashboard
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#E5E0D5]">
            <p className="text-xs font-semibold text-[#475569] mb-2.5">
              Akses Cepat Akun Demo:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(
                [
                  ["ahli_gizi", "Ahli Gizi", "Dr. Sari"],
                  ["chef", "Chef", "Chef Budi"],
                  ["ketua_sppg", "Ketua SPPG", "Hendra"],
                ] as const
              ).map(([role, label, person]) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => {
                    loginDemo(role);
                    redirectByRole(role);
                  }}
                  className="min-h-[44px] text-left sm:text-center px-3 py-2 rounded-xl border border-[#E5E0D5] bg-[#FAF8F4] hover:bg-[#ECFDF5] hover:text-[#14532D] hover:border-[#BBF7D0] transition-colors"
                >
                  <div className="text-xs font-bold">{label}</div>
                  <div className="text-xs text-[#475569]">{person}</div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
