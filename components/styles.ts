import { css } from "@/styled-system/css"

export const cardGridClass = css({
  display: "grid",
  gap: "44px 28px",
  sm: { gridTemplateColumns: "1fr 1fr" },
  lg: { gridTemplateColumns: "1fr 1fr 1fr" },
})
