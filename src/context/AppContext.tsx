"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  BahanMakan,
  KnowledgeBaseRule,
  MenuItem,
  RiwayatItem,
  StatusValidasi,
  UserRole,
  UserSession,
} from "@/types/sppg";
import { DEMO_USERS, INITIAL_BAHAN, INITIAL_MENUS, INITIAL_RULES } from "@/lib/seedData";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

interface AppContextValue {
  user: UserSession | null;
  loginDemo: (role: UserRole) => void;
  logout: () => void;
  bahanList: BahanMakan[];
  addBahan: (b: Omit<BahanMakan, "id">) => void;
  updateBahan: (id: number, b: Omit<BahanMakan, "id">) => void;
  deleteBahan: (id: number) => void;
  menus: MenuItem[];
  addMenu: (m: Omit<MenuItem, "id">, minKalori?: number, maxKalori?: number) => void;
  updateMenu: (id: number, m: Omit<MenuItem, "id">, minKalori?: number, maxKalori?: number) => void;
  deleteMenu: (id: number) => void;
  updateMenuStatus: (id: number, status: StatusValidasi, catatan?: string) => void;
  rules: KnowledgeBaseRule[];
  updateRuleRange: (menuId: number, minKalori: number, maxKalori: number) => void;
  riwayat: RiwayatItem[];
  addRiwayat: (item: Omit<RiwayatItem, "id" | "tanggal">) => void;
  deleteRiwayat: (id: number) => void;
  supabaseReady: boolean;
  loadingData: boolean;
  dataError: string | null;
  retryLoadData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(DEMO_USERS.ahli_gizi);
  const [bahanList, setBahanList] = useState<BahanMakan[]>(INITIAL_BAHAN);
  const [menus, setMenus] = useState<MenuItem[]>(INITIAL_MENUS);
  const [rules, setRules] = useState<KnowledgeBaseRule[]>(INITIAL_RULES);
  const [riwayat, setRiwayat] = useState<RiwayatItem[]>([
    {
      id: 1,
      tanggal: "2026-12-16 09:30",
      target_kalori: 1800,
      kategori: "Sedang",
      alergi: ["Kacang"],
      menu_hasil: ["Ayam Panggang & Nasi Merah", "Sup Ikan Kakap & Nasi Merah"],
    },
  ]);
  const [loadingData, setLoadingData] = useState<boolean>(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const loadSupabaseData = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;
    setLoadingData(true);
    setDataError(null);
    try {
      const { data, error } = await supabase.from("bahan_makan").select("*");
      if (error) {
        setDataError(`Gagal memuat data bahan dari Supabase: ${error.message}`);
      } else if (data && data.length > 0) {
        setBahanList(data as BahanMakan[]);
      }
    } catch (err) {
      setDataError(
        err instanceof Error
          ? `Koneksi Supabase bermasalah: ${err.message}`
          : "Gagal menghubungi server Supabase."
      );
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    const savedUser = typeof window !== "undefined" ? localStorage.getItem("sppg_user") : null;
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        // ignore invalid storage
      }
    }
    loadSupabaseData();
  }, [loadSupabaseData]);

  const loginDemo = (role: UserRole) => {
    const nextUser = DEMO_USERS[role];
    setUser(nextUser);
    localStorage.setItem("sppg_user", JSON.stringify(nextUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sppg_user");
  };

  const addBahan = (b: Omit<BahanMakan, "id">) => {
    const newId = Math.max(700, ...bahanList.map((x) => x.id)) + 1;
    setBahanList((prev) => [...prev, { ...b, id: newId }]);
  };

  const updateBahan = (id: number, b: Omit<BahanMakan, "id">) => {
    setBahanList((prev) => prev.map((item) => (item.id === id ? { ...b, id } : item)));
  };

  const deleteBahan = (id: number) => {
    setBahanList((prev) => prev.filter((item) => item.id !== id));
  };

  const addMenu = (
    m: Omit<MenuItem, "id">,
    minKalori = 1500,
    maxKalori = 2200
  ) => {
    const newId = Math.max(300, ...menus.map((x) => x.id)) + 1;
    setMenus((prev) => [...prev, { ...m, id: newId }]);
    const newRuleId = Math.max(400, ...rules.map((r) => r.id)) + 1;
    const ruleIndex = rules.length + 1;
    const kodeRule = `R-FC-${String(ruleIndex).padStart(2, "0")}`;
    setRules((prev) => [
      ...prev,
      {
        id: newRuleId,
        kode_rule: kodeRule,
        min_kalori: minKalori,
        max_kalori: maxKalori,
        hasil_menu_id: newId,
      },
    ]);
  };

  const updateMenu = (
    id: number,
    m: Omit<MenuItem, "id">,
    minKalori?: number,
    maxKalori?: number
  ) => {
    setMenus((prev) => prev.map((item) => (item.id === id ? { ...m, id } : item)));
    if (typeof minKalori === "number" && typeof maxKalori === "number") {
      setRules((prev) =>
        prev.map((r) =>
          r.hasil_menu_id === id
            ? { ...r, min_kalori: minKalori, max_kalori: maxKalori }
            : r
        )
      );
    }
  };

  const deleteMenu = (id: number) => {
    setMenus((prev) => prev.filter((item) => item.id !== id));
    setRules((prev) => prev.filter((r) => r.hasil_menu_id !== id));
  };

  const updateMenuStatus = (id: number, status: StatusValidasi, catatan = "") => {
    setMenus((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, status_validasi: status, catatan_validasi: catatan } : m
      )
    );
  };

  const updateRuleRange = (menuId: number, minKalori: number, maxKalori: number) => {
    setRules((prev) =>
      prev.map((r) =>
        r.hasil_menu_id === menuId
          ? { ...r, min_kalori: minKalori, max_kalori: maxKalori }
          : r
      )
    );
  };

  const addRiwayat = (item: Omit<RiwayatItem, "id" | "tanggal">) => {
    const now = new Date();
    const formatted = now.toISOString().slice(0, 16).replace("T", " ");
    setRiwayat((prev) => [{ ...item, id: Date.now(), tanggal: formatted }, ...prev]);
  };

  const deleteRiwayat = (id: number) => {
    setRiwayat((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        loginDemo,
        logout,
        bahanList,
        addBahan,
        updateBahan,
        deleteBahan,
        menus,
        addMenu,
        updateMenu,
        deleteMenu,
        updateMenuStatus,
        rules,
        updateRuleRange,
        riwayat,
        addRiwayat,
        deleteRiwayat,
        supabaseReady: isSupabaseConfigured,
        loadingData,
        dataError,
        retryLoadData: loadSupabaseData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
