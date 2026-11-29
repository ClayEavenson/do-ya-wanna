import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      // Exact active light palette from do-ya-wanna-app/src/constants/brand.ts
      colors: {
        lime: { DEFAULT: "#B8FF3D", hover: "#A9EF2C" },
        gunmetal: "#0D1012",
        "near-black": "#0D1012",
        "soft-white": "#F5F7F2",
        steel: "#596269",
        border: "#D9DDD5",
        placeholder: "#697278",
      },
      maxWidth: {
        content: "1160px",
      },
      borderRadius: {
        card: "20px",
        row: "16px",
        input: "12px",
        cta: "14px",
        pill: "9999px",
      },
      fontFamily: {
        archivo: ["var(--font-archivo)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
