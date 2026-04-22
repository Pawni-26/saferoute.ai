"use client"

import { useEffect, useRef, useState } from "react"
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline, useMapEvents, useMap } from "react-leaflet"
import L from "leaflet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { CHITKARA_CENTER, HOTSPOT_RADIUS_KM, sampleAccidentMarkers, generateHeatmapData } from "@/lib/prediction"
import type { AccidentMarker, Prediction, Route } from "@/lib/types"
import "leaflet/dist/leaflet.css"

// Fix for default marker icons in Leaflet with webpack
const createIcon = (color: string) => {
  return L.divIcon({
    className: "custom-marker",
    html: `<div style="
      background-color: ${color};
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  })
}

const userIcon = L.divIcon({
  className: "custom-marker",
  html: `<div style="
    background-color: #3b82f6;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 4px solid white;
    box-shadow: 0 2px 12px rgba(59,130,246,0.5);
    animation: pulse 2s infinite;
  "></div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
  popupAnchor: [0, -14],
})

const riskIcons = {
  low: createIcon("#22c55e"),
  medium: createIcon("#eab308"),
  high: createIcon("#ef4444"),
}

interface MapClickHandlerProps {
  onMapClick: (lat: number, lng: number) => void
}

function MapClickHandler({ onMapClick }: MapClickHandlerProps) {
  useMapEvents({
    click: (e) => {
      onMapClick(e.latlng.lat, e.latlng.lng)
    },
  })
  return null
}

interface HeatmapLayerProps {
  show: boolean
}

function HeatmapLayer({ show }: HeatmapLayerProps) {
  const map = useMap()
  const heatLayerRef = useRef<L.HeatLayer | null>(null)

  useEffect(() => {
    if (!map) return

    if (show) {
      const heatmapData = generateHeatmapData()
      // @ts-expect-error - leaflet.heat types not complete
      heatLayerRef.current = L.heatLayer(heatmapData, {
        radius: 25,
        blur: 15,
        maxZoom: 17,
        max: 1.0,
        gradient: {
          0.2: "#22c55e",
          0.4: "#84cc16",
          0.6: "#eab308",
          0.8: "#f97316",
          1.0: "#ef4444",
        },
      })
      heatLayerRef.current.addTo(map)
    } else {
      if (heatLayerRef.current) {
        map.removeLayer(heatLayerRef.current)
        heatLayerRef.current = null
      }
    }

    return () => {
      if (heatLayerRef.current) {
        map.removeLayer(heatLayerRef.current)
      }
    }
  }, [map, show])

  return null
}

interface AccidentMapProps {
  userMarker: { lat: number; lng: number } | null
  currentPrediction: Prediction | null
  onMapClick: (lat: number, lng: number) => void
  routes?: Route[]
  selectedRoute?: Route | null
}

export function AccidentMap({ userMarker, currentPrediction, onMapClick, routes = [], selectedRoute }: AccidentMapProps) {
  const [showHeatmap, setShowHeatmap] = useState(false)

  const riskBadgeColors = {
    low: "bg-green-500/10 text-green-600 border-green-500/20",
    medium: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    high: "bg-red-500/10 text-red-600 border-red-500/20",
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <CardTitle className="text-lg">
            Interactive Risk Map
          </CardTitle>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch
                id="heatmap"
                checked={showHeatmap}
                onCheckedChange={setShowHeatmap}
              />
              <Label htmlFor="heatmap" className="text-sm cursor-pointer">
                Show Accident Heatmap
              </Label>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-green-500" />
                Low
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                Medium
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                High
              </span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[500px] rounded-2xl overflow-hidden border border-border shadow-lg">
          <MapContainer
            center={[CHITKARA_CENTER.latitude, CHITKARA_CENTER.longitude]}
            zoom={14}
            style={{ height: "100%", width: "100%" }}
            className="z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            <MapClickHandler onMapClick={onMapClick} />
            <HeatmapLayer show={showHeatmap} />

            {/* Chitkara Hotspot Circle */}
            <Circle
              center={[CHITKARA_CENTER.latitude, CHITKARA_CENTER.longitude]}
              radius={HOTSPOT_RADIUS_KM * 1000}
              pathOptions={{
                color: "#ef4444",
                fillColor: "#ef4444",
                fillOpacity: 0.15,
                weight: 2,
                dashArray: "5, 5",
              }}
            >
              <Popup>
                <div className="text-center p-2">
                  <p className="font-semibold text-red-600">High Accident Risk Zone</p>
                  <p className="text-sm text-gray-600">(Sample Data)</p>
                  <p className="text-xs mt-2 text-gray-500">
                    Frequent accidents reported due to human error and highway conditions
                  </p>
                </div>
              </Popup>
            </Circle>

            {/* Sample Accident Markers */}
            {sampleAccidentMarkers.map((marker: AccidentMarker) => (
              <Marker
                key={marker.id}
                position={[marker.latitude, marker.longitude]}
                icon={riskIcons[marker.riskLevel]}
              >
                <Popup>
                  <div className="p-2 min-w-[180px]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Accident Data</span>
                      <Badge className={cn("text-xs border", riskBadgeColors[marker.riskLevel])}>
                        {marker.probability}%
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm">
                      <p><strong>Cause:</strong> {marker.likelyCause}</p>
                      <p><strong>Time:</strong> {marker.time}</p>
                      <p className="capitalize"><strong>Risk:</strong> {marker.riskLevel}</p>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}

            {/* Route Polylines */}
            {routes.map((route) => (
              <Polyline
                key={route.id}
                positions={route.points.map((p) => [p.latitude, p.longitude] as [number, number])}
                pathOptions={{
                  color: route.color,
                  weight: selectedRoute?.id === route.id ? 6 : 4,
                  opacity: selectedRoute?.id === route.id ? 1 : 0.6,
                  dashArray: route.isSafest ? undefined : "10, 10",
                }}
              >
                <Popup>
                  <div className="p-2 min-w-[150px]">
                    <p className="font-semibold flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: route.color }}
                      />
                      {route.name}
                    </p>
                    <div className="mt-2 space-y-1 text-sm text-gray-600">
                      <p>Distance: {route.distance} km</p>
                      <p>Time: {route.estimatedTime} min</p>
                      <p>Risk: {route.riskScore}%</p>
                      {route.isSafest && (
                        <p className="text-green-600 font-medium">Recommended Route</p>
                      )}
                    </div>
                  </div>
                </Popup>
              </Polyline>
            ))}

            {/* Route Start/End Markers */}
            {routes.length > 0 && routes[0].points.length > 0 && (
              <>
                <Marker
                  position={[routes[0].points[0].latitude, routes[0].points[0].longitude]}
                  icon={L.divIcon({
                    className: "custom-marker",
                    html: `<div style="
                      background-color: #22c55e;
                      width: 20px;
                      height: 20px;
                      border-radius: 50%;
                      border: 3px solid white;
                      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      font-weight: bold;
                      font-size: 10px;
                      color: white;
                    ">A</div>`,
                    iconSize: [20, 20],
                    iconAnchor: [10, 10],
                  })}
                >
                  <Popup>Start Point</Popup>
                </Marker>
                <Marker
                  position={[
                    routes[0].points[routes[0].points.length - 1].latitude,
                    routes[0].points[routes[0].points.length - 1].longitude,
                  ]}
                  icon={L.divIcon({
                    className: "custom-marker",
                    html: `<div style="
                      background-color: #ef4444;
                      width: 20px;
                      height: 20px;
                      border-radius: 50%;
                      border: 3px solid white;
                      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      font-weight: bold;
                      font-size: 10px;
                      color: white;
                    ">B</div>`,
                    iconSize: [20, 20],
                    iconAnchor: [10, 10],
                  })}
                >
                  <Popup>Destination</Popup>
                </Marker>
              </>
            )}

            {/* User Marker */}
            {userMarker && (
              <Marker
                position={[userMarker.lat, userMarker.lng]}
                icon={currentPrediction ? riskIcons[currentPrediction.riskLevel] : userIcon}
              >
                <Popup>
                  <div className="p-2 min-w-[180px]">
                    {currentPrediction ? (
                      <>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold">Your Prediction</span>
                          <Badge className={cn("text-xs border", riskBadgeColors[currentPrediction.riskLevel])}>
                            {currentPrediction.probability}%
                          </Badge>
                        </div>
                        <div className="space-y-1 text-sm">
                          <p><strong>Cause:</strong> {currentPrediction.likelyCause}</p>
                          <p><strong>Insight:</strong> {currentPrediction.insight}</p>
                        </div>
                      </>
                    ) : (
                      <p className="text-sm text-gray-600">
                        Click &quot;Predict Risk&quot; to analyze this location
                      </p>
                    )}
                  </div>
                </Popup>
              </Marker>
            )}
          </MapContainer>
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          Click anywhere on the map to select a location and predict accident risk
        </p>
      </CardContent>
    </Card>
  )
}
