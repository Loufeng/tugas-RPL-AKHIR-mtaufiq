import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SPPG Tapos Depok: Sistem Pakar Menu Sehat",
  description:
    "Rekomendasi menu makanan sehat berdasarkan kebutuhan kalori dan alergi menggunakan metode Forward Chaining.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={jakarta.className}>
        <AppProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </AppProvider>
      </body>
    </html>
  );
}
