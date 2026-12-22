import { css } from "@/styled-system/css"

/** ずれて重なる2つの区画。過去の敷地と現在の敷地を表す */
export const LogoMark = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <path d="M3 8 19 3 23 20 6 24Z" fill="#a5461a" />
    <path d="M11 11 29 9 27 29 9 27Z" fill="#0b5c8a" />
    <path d="M11 11 21 9.9 23 20 9.8 23.1Z" fill="#14211f" />
  </svg>
)

export const Logo = () => (
  <span
    className={css({
      display: "inline-flex",
      alignItems: "center",
      gap: "9px",
      fontSize: "25px",
      fontWeight: 700,
      lineHeight: 1,
      letterSpacing: "-0.02em",
    })}
  >
    <LogoMark />
    <span className={css({ mt: "-4px" })}>atachi</span>
  </span>
)
