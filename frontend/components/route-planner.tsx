"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, Navigation, Clock, Route as RouteIcon, Shield, ArrowRight, Search, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { knownLocations } from "@/lib/prediction"
import type { Route, RoutePoint } from "@/lib/types"

type RoutePoint = {
  latitude: number
  longitude: number
}

type Props = {
  onPlanRoute: (start: RoutePoint, end: RoutePoint) => void
}

interface RoutePlannerProps {
  routes: Route[]
  selectedRoute: Route | null
  onSelectRoute: (route: Route) => void
  onPlanRoute: (start: RoutePoint, end: RoutePoint) => void
  onClearRoutes: () => void
  isLoading: boolean
}

export function RoutePlanner({
  routes,
  selectedRoute,
  onSelectRoute,
  onPlanRoute,
  onClearRoutes,
  isLoading,
}: RoutePlannerProps) {
  const [startQuery, setStartQuery] = useState("")
  const [endQuery, setEndQuery] = useState("")
  const [showStartSuggestions, setShowStartSuggestions] = useState(false)
  const [showEndSuggestions, setShowEndSuggestions] = useState(false)
  const [startLocation, setStartLocation] = useState<RoutePoint | null>(null)
  const [endLocation, setEndLocation] = useState<RoutePoint | null>(null)

  const filteredStartLocations = useMemo(() => {
    if (!startQuery.trim()) return knownLocations
    return knownLocations.filter((loc) =>
      loc.name.toLowerCase().includes(startQuery.toLowerCase())
    )
  }, [startQuery])

  const filteredEndLocations = useMemo(() => {
    if (!endQuery.trim()) return knownLocations
    return knownLocations.filter((loc) =>
      loc.name.toLowerCase().includes(endQuery.toLowerCase())
    )
  }, [endQuery])

  const handleSelectStart = (loc: { name: string; latitude: number; longitude: number }) => {
    setStartQuery(loc.name)
    setStartLocation({ latitude: loc.latitude, longitude: loc.longitude })
    setShowStartSuggestions(false)
  }

  const handleSelectEnd = (loc: { name: string; latitude: number; longitude: number }) => {
    setEndQuery(loc.name)
    setEndLocation({ latitude: loc.latitude, longitude: loc.longitude })
    setShowEndSuggestions(false)
  }

  const handlePlanRoute = () => {
    if (startLocation && endLocation) {
      onPlanRoute(startLocation, endLocation)
    }
  }

  const handleClear = () => {
    setStartQuery("")
    setEndQuery("")
    setStartLocation(null)
    setEndLocation(null)
    onClearRoutes()
  }

  const riskBadgeColors = {
    low: "bg-green-500/10 text-green-700 border-green-500/30",
    medium: "bg-yellow-500/10 text-yellow-700 border-yellow-500/30",
    high: "bg-red-500/10 text-red-700 border-red-500/30",
  }

  return (
    <Card className="h-fit">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Navigation className="w-5 h-5 text-primary" />
          Route Planner
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Find the safest route to your destination
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Start Location */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-sm font-medium">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            Starting Point
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search location..."
              value={startQuery}
              onChange={(e) => {
                setStartQuery(e.target.value)
                setShowStartSuggestions(true)
              }}
              onFocus={() => setShowStartSuggestions(true)}
              className="pl-10"
            />
            {showStartSuggestions && filteredStartLocations.length > 0 && (
              <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg max-h-48 overflow-auto">
                {filteredStartLocations.map((loc) => (
                  <button
                    key={loc.name}
                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-accent transition-colors flex items-center gap-2"
                    onClick={() => handleSelectStart(loc)}
                  >
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    {loc.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Destination */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-sm font-medium">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            Destination
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search destination..."
              value={endQuery}
              onChange={(e) => {
                setEndQuery(e.target.value)
                setShowEndSuggestions(true)
              }}
              onFocus={() => setShowEndSuggestions(true)}
              className="pl-10"
            />
            {showEndSuggestions && filteredEndLocations.length > 0 && (
              <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg max-h-48 overflow-auto">
                {filteredEndLocations.map((loc) => (
                  <button
                    key={loc.name}
                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-accent transition-colors flex items-center gap-2"
                    onClick={() => handleSelectEnd(loc)}
                  >
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    {loc.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={handlePlanRoute}
            disabled={!startLocation || !endLocation || isLoading}
            className="flex-1"
          >
            {isLoading ? (
              <>
                <span className="animate-spin mr-2">
                  <RouteIcon className="w-4 h-4" />
                </span>
                Finding Routes...
              </>
            ) : (
              <>
                <RouteIcon className="w-4 h-4 mr-2" />
                Find Routes
              </>
            )}
          </Button>
          {routes.length > 0 && (
            <Button variant="outline" onClick={handleClear}>
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Route Results */}
        {routes.length > 0 && (
          <>
            <Separator />
            <div className="space-y-3">
              <h4 className="font-medium text-sm flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                Available Routes
              </h4>
              <div className="space-y-2">
                {routes.map((route) => (
                  <button
                    key={route.id}
                    onClick={() => onSelectRoute(route)}
                    className={cn(
                      "w-full p-4 rounded-xl border text-left transition-all",
                      selectedRoute?.id === route.id
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border hover:border-primary/50 hover:bg-accent/50"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: route.color }}
                          />
                          <span className="font-medium text-sm">{route.name}</span>
                          {route.isSafest && (
                            <Badge className="bg-green-500/10 text-green-700 border-green-500/30 text-xs">
                              Safest
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <ArrowRight className="w-3 h-3" />
                            {route.distance} km
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {route.estimatedTime} min
                          </span>
                        </div>
                      </div>
                      <Badge className={cn("text-xs border", riskBadgeColors[route.riskLevel])}>
                        {route.riskScore}% risk
                      </Badge>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Safety Tip */}
            {selectedRoute && (
              <div className={cn(
                "p-4 rounded-xl border",
                selectedRoute.isSafest
                  ? "bg-green-500/5 border-green-500/20"
                  : "bg-yellow-500/5 border-yellow-500/20"
              )}>
                <p className="text-sm">
                  {selectedRoute.isSafest ? (
                    <>
                      <strong className="text-green-700">Recommended:</strong>{" "}
                      <span className="text-muted-foreground">
                        This route has the lowest accident risk based on current conditions.
                      </span>
                    </>
                  ) : (
                    <>
                      <strong className="text-yellow-700">Note:</strong>{" "}
                      <span className="text-muted-foreground">
                        A safer route is available. Consider the green route for lower risk.
                      </span>
                    </>
                  )}
                </p>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}
