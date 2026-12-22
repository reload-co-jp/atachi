import { defineConfig } from "@pandacss/dev"

export default defineConfig({
  preflight: true,
  jsxFramework: "react",
  include: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  exclude: ["**/*.test.tsx"],
  outdir: "styled-system",
  presets: ["@pandacss/preset-base"],
  theme: {
    breakpoints: { sm: "560px", md: "820px", lg: "1100px" },
    tokens: {
      colors: {
        paper: { value: "#fbfcfb" },
        land: { value: "#e9eeec" },
        line: { value: "#c9d2cf" },
        ink: { value: "#14211f" },
        sub: { value: "#51615d" },
        // 「いま」と「かつて」を示す2色。サイト全体で役割を固定する
        now: { value: "#0b5c8a" },
        nowSoft: { value: "#dcebf3" },
        then: { value: "#a5461a" },
        thenSoft: { value: "#f6e4d9" },
      },
      fonts: {
        ui: {
          value:
            "var(--font-ui), 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', sans-serif",
        },
        prose: {
          value:
            "var(--font-prose), 'Hiragino Mincho ProN', 'Noto Serif JP', serif",
        },
      },
      sizes: { page: { value: "1200px" }, read: { value: "38em" } },
    },
  },
  globalCss: {
    html: { scrollBehavior: "smooth", scrollPaddingTop: "72px" },
    body: {
      bg: "paper",
      color: "ink",
      fontFamily: "ui",
      fontSize: "16px",
      lineHeight: 1.8,
      WebkitFontSmoothing: "antialiased",
    },
    "h1, h2, h3": {
      lineHeight: 1.35,
      fontWeight: 700,
      wordBreak: "auto-phrase",
      textWrap: "balance",
    },
    "a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, summary:focus-visible":
      { outline: "3px solid token(colors.now)", outlineOffset: "2px" },
    "@media (prefers-reduced-motion: reduce)": {
      html: { scrollBehavior: "auto" },
    },
  },
})
