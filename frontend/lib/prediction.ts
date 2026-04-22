import type { PredictionInput, Prediction, RiskLevel, LikelyCause, AccidentMarker, Route, RoutePoint } from "./types"

// Chitkara University coordinates
export const CHITKARA_CENTER = {
  latitude: 30.516,
  longitude: 76.659,
}

export const HOTSPOT_RADIUS_KM = 1.5

// Check if a point is within the Chitkara hotspot
export function isInHotspot(lat: number, lng: number): boolean {
  const distance = getDistanceKm(lat, lng, CHITKARA_CENTER.latitude, CHITKARA_CENTER.longitude)
  return distance <= HOTSPOT_RADIUS_KM
}

// Calculate distance between two points using Haversine formula
function getDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371 // Earth's radius in km
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180)
}

// Generate a simulated prediction
export function generatePrediction(input: PredictionInput): Prediction {
  let baseProbability = 30

  // Factor in location (hotspot)
  if (isInHotspot(input.latitude, input.longitude)) {
    baseProbability += 25
  }

  // Factor in weather
  switch (input.weather) {
    case "Fog":
      baseProbability += 20
      break
    case "Rain":
      baseProbability += 15
      break
    case "Snow":
      baseProbability += 25
      break
    case "Clear":
      baseProbability += 0
      break
  }

  // Factor in traffic density
  switch (input.trafficDensity) {
    case "High":
      baseProbability += 15
      break
    case "Medium":
      baseProbability += 8
      break
    case "Low":
      baseProbability += 0
      break
  }

  // Factor in road type
  switch (input.roadType) {
    case "Highway":
      baseProbability += 10
      break
    case "City Road":
      baseProbability += 5
      break
    case "Rural":
      baseProbability += 3
      break
  }

  // Add some randomness
  baseProbability += Math.random() * 10 - 5

  // Clamp probability
  const probability = Math.min(95, Math.max(5, Math.round(baseProbability)))

  // Determine risk level
  let riskLevel: RiskLevel
  if (probability >= 60) {
    riskLevel = "high"
  } else if (probability >= 35) {
    riskLevel = "medium"
  } else {
    riskLevel = "low"
  }

  // Determine likely cause
  const causes: LikelyCause[] = ["Human Error", "Road Condition", "Vehicle Issue"]
  let likelyCause: LikelyCause

  if (input.weather !== "Clear") {
    likelyCause = Math.random() > 0.3 ? "Road Condition" : "Human Error"
  } else if (input.trafficDensity === "High") {
    likelyCause = Math.random() > 0.4 ? "Human Error" : "Vehicle Issue"
  } else {
    likelyCause = causes[Math.floor(Math.random() * causes.length)]
  }

  // Generate insight
  const insights: string[] = []

  if (isInHotspot(input.latitude, input.longitude)) {
    insights.push("near highway junction")
  }
  if (input.weather !== "Clear") {
    insights.push(`${input.weather.toLowerCase()} conditions`)
  }
  if (input.trafficDensity === "High") {
    insights.push("heavy traffic")
  }
  if (input.roadType === "Highway") {
    insights.push("high-speed zone")
  }

  const insightMessage =
    insights.length > 0
      ? `${riskLevel === "high" ? "High" : riskLevel === "medium" ? "Moderate" : "Low"} risk due to ${insights.join(" and ")}`
      : `${riskLevel === "high" ? "High" : riskLevel === "medium" ? "Moderate" : "Low"} risk in this area`

  return {
    id: crypto.randomUUID(),
    timestamp: new Date(),
    input,
    probability,
    riskLevel,
    likelyCause,
    insight: insightMessage,
  }
}

// Sample accident markers around Chitkara/Rajpura highway
export const sampleAccidentMarkers: AccidentMarker[] = [
  {
    id: "1",
    latitude: 30.518,
    longitude: 76.662,
    probability: 78,
    riskLevel: "high",
    likelyCause: "Human Error",
    time: "08:45 AM - Peak Hours",
  },
  {
    id: "2",
    latitude: 30.514,
    longitude: 76.655,
    probability: 65,
    riskLevel: "high",
    likelyCause: "Road Condition",
    time: "07:30 PM - Evening Rush",
  },
  {
    id: "3",
    latitude: 30.520,
    longitude: 76.658,
    probability: 52,
    riskLevel: "medium",
    likelyCause: "Vehicle Issue",
    time: "02:15 PM - Afternoon",
  },
  {
    id: "4",
    latitude: 30.512,
    longitude: 76.663,
    probability: 45,
    riskLevel: "medium",
    likelyCause: "Human Error",
    time: "10:30 AM - Mid-Morning",
  },
  {
    id: "5",
    latitude: 30.522,
    longitude: 76.654,
    probability: 28,
    riskLevel: "low",
    likelyCause: "Road Condition",
    time: "03:00 AM - Night",
  },
  {
    id: "6",
    latitude: 30.510,
    longitude: 76.660,
    probability: 22,
    riskLevel: "low",
    likelyCause: "Vehicle Issue",
    time: "11:45 AM - Late Morning",
  },
]

// Generate heatmap data points
export function generateHeatmapData(): [number, number, number][] {
  const points: [number, number, number][] = []

  // Concentrated around Chitkara/highway area
  for (let i = 0; i < 100; i++) {
    const lat = CHITKARA_CENTER.latitude + (Math.random() - 0.5) * 0.03
    const lng = CHITKARA_CENTER.longitude + (Math.random() - 0.5) * 0.03
    const intensity = Math.random() * 0.8 + 0.2
    points.push([lat, lng, intensity])
  }

  // Add some along the highway
  for (let i = 0; i < 50; i++) {
    const offset = (i - 25) * 0.002
    const lat = CHITKARA_CENTER.latitude + offset
    const lng = CHITKARA_CENTER.longitude + offset * 0.5
    const intensity = Math.random() * 0.6 + 0.2
    points.push([lat, lng, intensity])
  }

  return points
}

// Calculate distance between two points
export function getDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371 // Earth's radius in km
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// Generate intermediate points for a route
function generateRoutePoints(
  start: RoutePoint,
  end: RoutePoint,
  variation: number
): RoutePoint[] {
  const points: RoutePoint[] = [start]
  const numPoints = 8

  for (let i = 1; i < numPoints; i++) {
    const t = i / numPoints
    const baseLat = start.latitude + (end.latitude - start.latitude) * t
    const baseLng = start.longitude + (end.longitude - start.longitude) * t
    
    // Add variation to create different routes
    const perpLat = -(end.longitude - start.longitude)
    const perpLng = end.latitude - start.latitude
    const perpLen = Math.sqrt(perpLat * perpLat + perpLng * perpLng)
    
    const offset = variation * Math.sin(t * Math.PI) * 0.015
    
    points.push({
      latitude: baseLat + (perpLat / perpLen) * offset,
      longitude: baseLng + (perpLng / perpLen) * offset,
    })
  }

  points.push(end)
  return points
}

// Calculate route risk based on points passing through hotspot
function calculateRouteRisk(points: RoutePoint[]): number {
  let totalRisk = 0
  let hotspotPoints = 0

  for (const point of points) {
    if (isInHotspot(point.latitude, point.longitude)) {
      hotspotPoints++
      totalRisk += 25
    }
    // Base risk for each segment
    totalRisk += 5
  }

  // Normalize and add some randomness
  const baseRisk = (totalRisk / points.length) + Math.random() * 10
  return Math.min(95, Math.max(10, Math.round(baseRisk)))
}

// Calculate total route distance
function calculateRouteDistance(points: RoutePoint[]): number {
  let distance = 0
  for (let i = 0; i < points.length - 1; i++) {
    distance += getDistance(
      points[i].latitude,
      points[i].longitude,
      points[i + 1].latitude,
      points[i + 1].longitude
    )
  }
  return distance
}

// Generate alternative routes between two points
export async function generateRoutes(start, end) {

  try {
    const res = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        weather: 1,
        road: 1,
        traffic: 2,
        light: 1,
        hour: 20,
        driver_fault: 1,
        speed: 1,
        vehicle: 0
      })
    });

    const result = await res.json();
    console.log("API RESULT:", result);

    // 🔥 convert backend result into route format
    const riskLevel =
      result.risk === 2 ? "high" :
      result.risk === 1 ? "medium" : "low";

    return [
      {
        id: "route-1",
        name: "AI Predicted Route",
        distance: 5,
        estimatedTime: 10,
        riskScore: result.risk * 30,
        riskLevel: riskLevel,
        isSafest: true,
        color: "#22c55e",
        points: [
          start,
          end
        ]
      }
    ];

  } catch (error) {
    console.error("ERROR:", error);
    return [];
  }
}
// Known locations for search suggestions
export const knownLocations: { name: string; latitude: number; longitude: number }[] = [
  { name: "Chitkara University", latitude: 30.516, longitude: 76.659 },
  { name: "Rajpura Railway Station", latitude: 30.483, longitude: 76.594 },
  { name: "Rajpura Bus Stand", latitude: 30.476, longitude: 76.593 },
  { name: "Sirhind", latitude: 30.636, longitude: 76.389 },
  { name: "Patiala", latitude: 30.340, longitude: 76.387 },
  { name: "Ambala City", latitude: 30.378, longitude: 76.782 },
  { name: "Chandigarh", latitude: 30.733, longitude: 76.779 },
  { name: "Mohali", latitude: 30.704, longitude: 76.717 },
]
