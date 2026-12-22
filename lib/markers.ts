import type { MapMarker } from "@/components/map-view"
import type { Spot } from "./schema"

export const spotMarker = (spot: Spot, label?: string): MapMarker => ({
  id: spot.id,
  latitude: spot.latitude,
  longitude: spot.longitude,
  title: spot.currentName,
  subtitle: spot.formerName,
  href: `/spots/${spot.slug}/`,
  label,
  kind: "spot",
})
