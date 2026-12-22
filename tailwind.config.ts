import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        clinical: {
          bg: "#FAF8F4",
          surface: "#FFFFFF",
          border: "#E5E0D5",
          ink: "#0F172A",
          muted: "#475569",
          green: "#14532D",
          greenHover: "#166534",
          greenSoft: "#ECFDF5",
          greenBorder: "#BBF7D0",
          terracotta: "#C2410C",
          terracottaSoft: "#FFF7ED",
        },
      },
    },
  },
  plugins: [],
};

export default config;
