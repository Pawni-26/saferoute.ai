"use client"

import { useState, useCallback } from "react"
import dynamic from "next/dynamic"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { PredictionForm } from "@/components/prediction-form"
import { PredictionOutput } from "@/components/prediction-output"
import { RecentPredictions } from "@/components/recent-predictions"
import { RoutePlanner } from "@/components/route-planner"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"
import { generatePrediction, isInHotspot, CHITKARA_CENTER, generateRoutes } from "@/lib/prediction"
import type { Prediction, Weather, TrafficDensity, RoadType, Route, RoutePoint } from "@/lib/types"

// Dynamic import for the map to avoid SSR issues with Leaflet
const AccidentMap = dynamic(
  () => import("@/components/accident-map").then((mod) => mod.AccidentMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[500px] rounded-2xl bg-muted animate-pulse flex items-center justify-center">
        <p className="text-muted-foreground">Loading map...</p>
      </div>
    ),
  }
)

export default function HomePage() {
  // Form state
  const [location, setLocation] = useState("")
  const [dateTime, setDateTime] = useState(() => {
    const now = new Date()
    return now.toISOString().slice(0, 16)
  })
  const [weather, setWeather] = useState<Weather>("Clear")
  const [trafficDensity, setTrafficDensity] = useState<TrafficDensity>("Medium")
  const [roadType, setRoadType] = useState<RoadType>("Highway")

  // Map state
  const [userMarker, setUserMarker] = useState<{ lat: number; lng: number } | null>(null)

  // Prediction state
  const [currentPrediction, setCurrentPrediction] = useState<Prediction | null>(null)
  const [recentPredictions, setRecentPredictions] = useState<Prediction[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isLocating, setIsLocating] = useState(false)

  // Route state
  const [routes, setRoutes] = useState<Route[]>([])
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null)
  const [isRoutePlanning, setIsRoutePlanning] = useState(false)

  // Handle map click
  const handleMapClick = useCallback((lat: number, lng: number) => {
    setUserMarker({ lat, lng })
    setLocation(`${lat.toFixed(4)}, ${lng.toFixed(4)}`)
    setCurrentPrediction(null)
  }, [])

  // Handle use current location
  const handleUseCurrentLocation = useCallback(() => {
    setIsLocating(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setUserMarker({ lat: latitude, lng: longitude })
          setLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`)
          setCurrentPrediction(null)
          setIsLocating(false)
        },
        () => {
          // Fall back to Chitkara University
          setUserMarker({ lat: CHITKARA_CENTER.latitude, lng: CHITKARA_CENTER.longitude })
          setLocation(`${CHITKARA_CENTER.latitude.toFixed(4)}, ${CHITKARA_CENTER.longitude.toFixed(4)}`)
          setIsLocating(false)
        }
      )
    } else {
      // Fall back to Chitkara University
      setUserMarker({ lat: CHITKARA_CENTER.latitude, lng: CHITKARA_CENTER.longitude })
      setLocation(`${CHITKARA_CENTER.latitude.toFixed(4)}, ${CHITKARA_CENTER.longitude.toFixed(4)}`)
      setIsLocating(false)
    }
  }, [])

  // Handle prediction
  const handlePredict = useCallback(() => {
    if (!location || !userMarker) return

    setIsLoading(true)

    // Simulate API call delay
    setTimeout(() => {
      const prediction = generatePrediction({
        location,
        latitude: userMarker.lat,
        longitude: userMarker.lng,
        dateTime,
        weather,
        trafficDensity,
        roadType,
      })

      setCurrentPrediction(prediction)
      setRecentPredictions((prev) => [prediction, ...prev].slice(0, 5))
      setIsLoading(false)
    }, 1500)
  }, [location, userMarker, dateTime, weather, trafficDensity, roadType])

  // Handle select recent prediction
  const handleSelectPrediction = useCallback((prediction: Prediction) => {
    setCurrentPrediction(prediction)
    setUserMarker({
      lat: prediction.input.latitude,
      lng: prediction.input.longitude,
    })
    setLocation(prediction.input.location)
    setWeather(prediction.input.weather)
    setTrafficDensity(prediction.input.trafficDensity)
    setRoadType(prediction.input.roadType)
  }, [])

  // Handle route planning
  const handlePlanRoute = useCallback((start: RoutePoint, end: RoutePoint) => {
    setIsRoutePlanning(true)
    
    // Simulate API call delay
    setTimeout(async() => {
      const generatedRoutes = await generateRoutes(start, end)
      setRoutes(generatedRoutes)
      // Auto-select the safest route
      const safestRoute = generatedRoutes.find((r) => r.isSafest) || generatedRoutes[0]
      setSelectedRoute(safestRoute)
      setIsRoutePlanning(false)
    }, 1000)
  }, [])

  // Handle route selection
  const handleSelectRoute = useCallback((route: Route) => {
    setSelectedRoute(route)
  }, [])

  // Handle clear routes
  const handleClearRoutes = useCallback(() => {
    setRoutes([])
    setSelectedRoute(null)
  }, [])

  const locationInHotspot = userMarker ? isInHotspot(userMarker.lat, userMarker.lng) : false

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <HeroSection />

      {/* Main Predictor Section */}
      <section id="predictor" className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Risk Predictor</h2>
            <p className="text-muted-foreground">
              Select a location on the map or enter coordinates, configure conditions, 
              and get instant accident risk predictions.
            </p>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Left Panel - Input Form */}
            <PredictionForm
              location={location}
              setLocation={setLocation}
              dateTime={dateTime}
              setDateTime={setDateTime}
              weather={weather}
              setWeather={setWeather}
              trafficDensity={trafficDensity}
              setTrafficDensity={setTrafficDensity}
              roadType={roadType}
              setRoadType={setRoadType}
              onUseCurrentLocation={handleUseCurrentLocation}
              onPredict={handlePredict}
              isLoading={isLoading}
              isLocating={isLocating}
            />

            {/* Right Panel - Prediction Output */}
            <div className="space-y-6">
              <PredictionOutput
                prediction={currentPrediction}
                isInHotspot={locationInHotspot && currentPrediction !== null}
              />
              <RecentPredictions
                predictions={recentPredictions}
                onSelectPrediction={handleSelectPrediction}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Route Planner Section */}
      <section id="routes" className="py-16 bg-accent/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Safe Route Navigation</h2>
            <p className="text-muted-foreground">
              Plan your journey with safety in mind. Compare routes and choose the one 
              with the lowest accident risk.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Route Planner Panel */}
            <div className="lg:col-span-1">
              <RoutePlanner
                routes={routes}
                selectedRoute={selectedRoute}
                onSelectRoute={handleSelectRoute}
                onPlanRoute={handlePlanRoute}
                onClearRoutes={handleClearRoutes}
                isLoading={isRoutePlanning}
              />
            </div>

            {/* Map */}
            <div className="lg:col-span-2">
              <AccidentMap
                userMarker={userMarker}
                currentPrediction={currentPrediction}
                onMapClick={handleMapClick}
                routes={routes}
                selectedRoute={selectedRoute}
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Footer */}
      <Footer />
    </div>
  )
}
