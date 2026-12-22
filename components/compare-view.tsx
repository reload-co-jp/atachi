"use client"

import { useEffect, useRef, useState } from "react"
import type { Map as LeafletMap, TileLayer } from "leaflet"
import "leaflet/dist/leaflet.css"
import { css, cx } from "@/styled-system/css"
import {
  CURRENT_PHOTO,
  GSI_ATTRIBUTION,
  PAST_LAYERS,
  type PastLayerId,
} from "@/lib/tiles"

const HANDLE = 48

const range = css({
  position: "absolute",
  inset: "0",
  zIndex: 1000,
  w: "100%",
  h: "100%",
  m: "0",
  appearance: "none",
  bg: "transparent",
  pointerEvents: "none",
  "&::-webkit-slider-runnable-track": { h: "100%", bg: "transparent" },
  "&::-webkit-slider-thumb": {
    appearance: "none",
    pointerEvents: "auto",
    w: "48px",
    h: "100%",
    opacity: 0,
    cursor: "ew-resize",
  },
  "&::-moz-range-track": { h: "100%", bg: "transparent" },
  "&::-moz-range-thumb": {
    pointerEvents: "auto",
    w: "48px",
    h: "100%",
    border: "none",
    borderRadius: "0",
    opacity: 0,
    cursor: "ew-resize",
  },
  "&:focus-visible + div": { outline: "3px solid token(colors.now)" },
})

const corner = css({
  position: "absolute",
  top: "12px",
  zIndex: 900,
  px: "10px",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: "30px",
  color: "paper",
  pointerEvents: "none",
})

/** 左に過去、右に現在の空中写真を重ね、境界を動かして見比べる */
export const CompareView = ({
  latitude,
  longitude,
  zoom,
  layerIds,
  placeName,
  initialPosition = 50,
  height = css({ h: { base: "420px", md: "560px" } }),
}: {
  latitude: number
  longitude: number
  zoom: number
  layerIds: readonly PastLayerId[]
  placeName: string
  /** 境界の最初の位置（0〜100） */
  initialPosition?: number
  height?: string
}) => {
  const box = useRef<HTMLDivElement>(null)
  const mapRef = useRef<LeafletMap | null>(null)
  const pastRef = useRef<TileLayer | null>(null)
  const clipRef = useRef<() => void>(() => {})
  const positionRef = useRef(initialPosition)
  const [position, setPosition] = useState(initialPosition)
  const [layerId, setLayerId] = useState<PastLayerId>(layerIds[0])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    import("leaflet").then(({ default: L }) => {
      if (cancelled || !box.current) return
      const map = L.map(box.current, {
        center: [latitude, longitude],
        zoom,
        minZoom: 14,
        maxZoom: 18,
        scrollWheelZoom: false,
        dragging: !L.Browser.mobile,
      })
      map.attributionControl.addAttribution(GSI_ATTRIBUTION)
      L.tileLayer(CURRENT_PHOTO.url, {
        maxNativeZoom: CURRENT_PHOTO.maxNativeZoom,
      }).addTo(map)
      const pane = map.createPane("past")
      pane.style.zIndex = "250"
      clipRef.current = () => {
        const { x: width, y: height } = map.getSize()
        const cut = HANDLE / 2 + ((width - HANDLE) * positionRef.current) / 100
        const nw = map.containerPointToLayerPoint([0, 0])
        const se = map.containerPointToLayerPoint([cut, height])
        pane.style.clip = `rect(${nw.y}px, ${se.x}px, ${se.y}px, ${nw.x}px)`
      }
      map.on("move zoomend resize viewreset", clipRef.current)
      clipRef.current()
      mapRef.current = map
      setReady(true)
    })
    return () => {
      cancelled = true
      mapRef.current?.remove()
      mapRef.current = null
      pastRef.current = null
      setReady(false)
    }
  }, [latitude, longitude, zoom])

  useEffect(() => {
    if (!ready) return
    let cancelled = false
    import("leaflet").then(({ default: L }) => {
      if (cancelled || !mapRef.current) return
      const { url, maxNativeZoom } = PAST_LAYERS[layerId]
      pastRef.current?.remove()
      pastRef.current = L.tileLayer(url, {
        maxNativeZoom,
        pane: "past",
      }).addTo(mapRef.current)
    })
    return () => {
      cancelled = true
    }
  }, [ready, layerId])

  const move = (value: number) => {
    positionRef.current = value
    setPosition(value)
    clipRef.current()
  }

  return (
    <div>
      <div
        className={cx(
          css({
            position: "relative",
            isolation: "isolate",
            overflow: "hidden",
            bg: "land",
          }),
          height
        )}
      >
        <div
          ref={box}
          role="region"
          aria-label={`${placeName}の空中写真`}
          className={css({ position: "absolute", inset: "0", bg: "land" })}
        />
        <span className={cx(corner, css({ left: "56px", bg: "then" }))}>
          {PAST_LAYERS[layerId].label}
        </span>
        <span className={cx(corner, css({ right: "12px", bg: "now" }))}>
          現在
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => move(Number(e.target.value))}
          aria-label="過去と現在の境界の位置"
          className={range}
        />
        <div
          aria-hidden="true"
          className={css({
            position: "absolute",
            top: "0",
            bottom: "0",
            zIndex: 950,
            w: "3px",
            ml: "-1.5px",
            bg: "paper",
            pointerEvents: "none",
          })}
          style={{
            left: `calc(${HANDLE / 2}px + (100% - ${HANDLE}px) * ${position / 100})`,
          }}
        >
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            className={css({
              position: "absolute",
              top: "50%",
              left: "50%",
              maxW: "none",
              transform: "translate(-50%, -50%)",
            })}
          >
            <circle cx="22" cy="22" r="21" fill="#fbfcfb" />
            <path
              d="M17 14 9 22l8 8M27 14l8 8-8 8"
              fill="none"
              stroke="#14211f"
              strokeWidth="2.5"
            />
          </svg>
        </div>
      </div>
      {layerIds.length > 1 && (
        <div
          role="group"
          aria-label="過去の空中写真の年代"
          className={css({
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            mt: "12px",
          })}
        >
          {layerIds.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === layerId}
              onClick={() => setLayerId(id)}
              className={css({
                minH: "44px",
                px: "14px",
                fontSize: "14px",
                cursor: "pointer",
                border: "1px solid token(colors.then)",
                color: "then",
                bg: "paper",
                _hover: { bg: "thenSoft" },
                "&[aria-pressed=true]": { bg: "then", color: "paper" },
              })}
            >
              {PAST_LAYERS[id].label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
