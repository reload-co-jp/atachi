"use client"

import { useEffect, useRef } from "react"
import type { Map as LeafletMap } from "leaflet"
import "leaflet/dist/leaflet.css"
import { css, cx } from "@/styled-system/css"
import { GSI_ATTRIBUTION, PALE_MAP } from "@/lib/tiles"

export type MapMarker = {
  id: string
  latitude: number
  longitude: number
  title: string
  subtitle?: string
  href?: string
  /** ピンの中に出す番号。省略時は点だけを表示 */
  label?: string
  kind: "spot" | "point"
}

const pin = css({
  "& span": {
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    display: "grid",
    placeItems: "center",
    minW: "26px",
    h: "26px",
    borderRadius: "13px",
    border: "2px solid token(colors.paper)",
    color: "paper",
    fontFamily: "ui",
    fontSize: "13px",
    fontWeight: 700,
    lineHeight: 1,
  },
  "&[data-kind=spot] span, &.pin-spot span": { bg: "then" },
  "&.pin-point span": { bg: "now" },
  "&.pin-here span": {
    bg: "ink",
    minW: "18px",
    w: "18px",
    h: "18px",
  },
})

const frame = css({
  isolation: "isolate",
  w: "100%",
  bg: "land",
  "& .leaflet-popup-content": {
    fontFamily: "ui",
    fontSize: "14px",
    lineHeight: 1.6,
    "& a": { color: "now", fontWeight: 700, textDecoration: "underline" },
  },
})

/** Leafletのポップアップ用DOM。文字列連結でHTMLを組み立てない */
const popupOf = (m: MapMarker) => {
  const box = document.createElement("div")
  const title = document.createElement(m.href ? "a" : "strong")
  title.textContent = m.title
  if (m.href) title.setAttribute("href", m.href)
  box.append(title)
  if (m.subtitle) {
    box.append(document.createElement("br"), m.subtitle)
  }
  return box
}

export const MapView = ({
  markers,
  here,
  line = false,
  freeDrag = false,
  label,
  className,
}: {
  markers: MapMarker[]
  here?: { latitude: number; longitude: number } | null
  /** マーカーを順番どおりに直線で結ぶ */
  line?: boolean
  /** 1本指での移動を許可する。記事内の地図では画面スクロールを優先して無効にする */
  freeDrag?: boolean
  label: string
  className?: string
}) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let map: LeafletMap | undefined
    let cancelled = false
    import("leaflet").then(({ default: L }) => {
      if (cancelled || !ref.current) return
      map = L.map(ref.current, {
        scrollWheelZoom: freeDrag,
        dragging: freeDrag || !L.Browser.mobile,
      })
      L.tileLayer(PALE_MAP.url, {
        maxNativeZoom: PALE_MAP.maxNativeZoom,
        maxZoom: 19,
        attribution: GSI_ATTRIBUTION,
      }).addTo(map)

      const icon = (kind: string, text = "") => {
        const span = document.createElement("span")
        span.textContent = text
        return L.divIcon({
          className: cx(pin, `pin-${kind}`),
          html: span,
          iconSize: [44, 44],
        })
      }
      const points = markers.map((m) => L.latLng(m.latitude, m.longitude))
      if (line)
        L.polyline(points, {
          color: "#0b5c8a",
          weight: 3,
          dashArray: "2 8",
          interactive: false,
        }).addTo(map)
      markers.forEach((m, i) =>
        L.marker(points[i], {
          icon: icon(m.kind, m.label),
          title: m.title,
          alt: m.title,
        })
          .bindPopup(() => popupOf(m))
          .addTo(map!)
      )
      if (here) {
        const at = L.latLng(here.latitude, here.longitude)
        L.marker(at, { icon: icon("here"), title: "現在地", alt: "現在地" })
          .bindPopup("現在地")
          .addTo(map)
        const nearest = [...points].sort(
          (a, b) => at.distanceTo(a) - at.distanceTo(b)
        )[0]
        map.fitBounds(L.latLngBounds([at, nearest ?? at]).pad(0.3), {
          maxZoom: 16,
        })
      } else {
        map.fitBounds(L.latLngBounds(points).pad(0.15), { maxZoom: 16 })
      }
    })
    return () => {
      cancelled = true
      map?.remove()
    }
  }, [markers, here, line, freeDrag])

  return (
    <div
      ref={ref}
      role="region"
      aria-label={label}
      className={cx(frame, className ?? css({ h: "380px" }))}
    />
  )
}
