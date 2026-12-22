"use client"

import Link from "next/link"
import { useState } from "react"
import { css } from "@/styled-system/css"
import { distanceBetween, type LatLng } from "@/lib/geo"
import { formatDistance } from "@/lib/site"
import { MapView, type MapMarker } from "./map-view"

const ERRORS: Record<number, string> = {
  1: "位置情報の利用が許可されていません。ブラウザの設定で許可すると、近い順に並べられます。",
  2: "現在地を取得できませんでした。屋外など電波の届く場所で、もう一度お試しください。",
  3: "現在地の取得に時間がかかっています。もう一度お試しください。",
}

/** 全跡地の地図と一覧。現在地がわかれば近い順に並べ替える */
export const NearbyMap = ({ markers }: { markers: MapMarker[] }) => {
  const [here, setHere] = useState<LatLng | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  const locate = () => {
    if (!navigator.geolocation) {
      setError("このブラウザでは現在地を利用できません。")
      return
    }
    setBusy(true)
    setError("")
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setHere({ latitude: coords.latitude, longitude: coords.longitude })
        setBusy(false)
      },
      (e) => {
        setError(ERRORS[e.code] ?? ERRORS[2])
        setBusy(false)
      },
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 60_000 }
    )
  }

  const list = markers.map((m) => ({
    ...m,
    distance: here ? distanceBetween(here, m) : null,
  }))
  if (here) list.sort((a, b) => a.distance! - b.distance!)

  return (
    <div
      className={css({
        display: "grid",
        gap: "24px",
        lg: { gridTemplateColumns: "2fr 1fr" },
      })}
    >
      <MapView
        markers={markers}
        here={here}
        freeDrag
        label="跡地の地図"
        className={css({ h: { base: "56vh", lg: "72vh" }, minH: "340px" })}
      />
      <div>
        <button
          type="button"
          onClick={locate}
          disabled={busy}
          className={css({
            w: "100%",
            minH: "52px",
            bg: "now",
            color: "paper",
            fontWeight: 700,
            cursor: "pointer",
            _hover: { bg: "ink" },
            _disabled: { opacity: 0.6, cursor: "wait" },
          })}
        >
          {busy ? "現在地を確認中…" : "現在地から近い順に並べる"}
        </button>
        <p className={css({ mt: "8px", fontSize: "13px", color: "sub" })}>
          現在地はこの端末の中だけで使い、送信・保存はしません。距離は直線距離です。
        </p>
        {error && (
          <p role="alert" className={css({ mt: "8px", color: "then" })}>
            {error}
          </p>
        )}
        <ol className={css({ mt: "16px" })}>
          {list.map((m) => (
            <li
              key={m.id}
              className={css({ borderTop: "1px solid token(colors.line)" })}
            >
              <Link
                href={m.href ?? "#"}
                className={css({
                  display: "block",
                  py: "12px",
                  _hover: { color: "now" },
                })}
              >
                <strong>{m.title}</strong>
                {m.distance !== null && (
                  <span className={css({ float: "right", fontWeight: 700 })}>
                    {formatDistance(m.distance)}
                  </span>
                )}
                <span
                  className={css({
                    display: "block",
                    fontSize: "14px",
                    color: "then",
                  })}
                >
                  {m.subtitle}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
