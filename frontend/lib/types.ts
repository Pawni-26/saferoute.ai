export type RiskLevel = "low" | "medium" | "high"

export type LikelyCause = "Human Error" | "Road Condition" | "Vehicle Issue"

export type Weather = "Clear" | "Rain" | "Fog" | "Snow"

export type TrafficDensity = "Low" | "Medium" | "High"

export type RoadType = "Highway" | "City Road" | "Rural"

export interface PredictionInput {
  location: string
  latitude: number
  longitude: number
  dateTime: string
  weather: Weather
  trafficDensity: TrafficDensity
  roadType: RoadType
}

export interface Prediction {
  id: string
  timestamp: Date
  input: PredictionInput
  probability: number
  riskLevel: RiskLevel
  likelyCause: LikelyCause
  insight: string
}

export interface AccidentMarker {
  id: string
  latitude: number
  longitude: number
  probability: number
  riskLevel: RiskLevel
  likelyCause: LikelyCause
  time: string
}

export interface RoutePoint {
  latitude: number
  longitude: number
}

export interface Route {
  id: string
  name: string
  points: RoutePoint[]
  distance: number
  estimatedTime: number
  riskScore: number
  riskLevel: RiskLevel
  isSafest: boolean
  color: string
}
