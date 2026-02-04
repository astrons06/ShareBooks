import type { Config } from "tailwindcss"

const config: Config = {
  // Tailwind v4는 CSS-first(@import "tailwindcss")로도 동작하지만,
  // 프로젝트에서 쓰는 커스텀 theme/색상(특히 v0 mockup) 병합을 위해 config를 유지합니다.
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // _mockup의 보라색 계열(차트/강조용) 컬러를 명시적으로 노출
      colors: {
        "chart-2": "var(--chart-2)",
        sharebooks: {
          purple: {
            50: "#f5f3ff",
            100: "#ede9fe",
            200: "#ddd6fe",
            300: "#c4b5fd",
            400: "#a78bfa",
            500: "#8b5cf6",
            600: "#7c3aed", // _mockup --chart-2
            700: "#6d28d9",
            800: "#5b21b6",
            900: "#4c1d95",
          },
        },
      },
      fontFamily: {
        sans: ["Noto Sans KR", "Pretendard", "ui-sans-serif", "system-ui"],
        serif: ["Noto Serif KR", "Batang", "ui-serif", "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      // _mockup에서는 별도의 커스텀 keyframes 정의가 없고 `animate-pulse` 등을 사용합니다.
      // 필요 시 여기에 추가합니다.
    },
  },
  plugins: [],
}

export default config

