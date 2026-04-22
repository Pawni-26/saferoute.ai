"use client"

import { MapPin, Navigation, Calendar, Cloud, Car, Route } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Spinner } from "@/components/ui/spinner"
import type { Weather, TrafficDensity, RoadType } from "@/lib/types"

interface PredictionFormProps {
  location: string
  setLocation: (location: string) => void
  dateTime: string
  setDateTime: (dateTime: string) => void
  weather: Weather
  setWeather: (weather: Weather) => void
  trafficDensity: TrafficDensity
  setTrafficDensity: (density: TrafficDensity) => void
  roadType: RoadType
  setRoadType: (type: RoadType) => void
  onUseCurrentLocation: () => void
  onPredict: () => void
  isLoading: boolean
  isLocating: boolean
}

export function PredictionForm({
  location,
  setLocation,
  dateTime,
  setDateTime,
  weather,
  setWeather,
  trafficDensity,
  setTrafficDensity,
  roadType,
  setRoadType,
  onUseCurrentLocation,
  onPredict,
  isLoading,
  isLocating,
}: PredictionFormProps) {
  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <MapPin className="w-5 h-5 text-primary" />
          Input Parameters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Location Input */}
        <div className="space-y-2">
          <Label htmlFor="location" className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Location
          </Label>
          <Input
            id="location"
            placeholder="Enter location or click on map"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={onUseCurrentLocation}
            disabled={isLocating}
          >
            {isLocating ? (
              <>
                <Spinner className="w-4 h-4 mr-2" />
                Locating...
              </>
            ) : (
              <>
                <Navigation className="w-4 h-4 mr-2" />
                Use Current Location
              </>
            )}
          </Button>
        </div>

        {/* Date & Time */}
        <div className="space-y-2">
          <Label htmlFor="datetime" className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Date & Time
          </Label>
          <Input
            id="datetime"
            type="datetime-local"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
          />
        </div>

        {/* Weather */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Cloud className="w-4 h-4" />
            Weather Condition
          </Label>
          <Select value={weather} onValueChange={(v) => setWeather(v as Weather)}>
            <SelectTrigger>
              <SelectValue placeholder="Select weather" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Clear">☀️ Clear</SelectItem>
              <SelectItem value="Rain">🌧️ Rain</SelectItem>
              <SelectItem value="Fog">🌫️ Fog</SelectItem>
              <SelectItem value="Snow">❄️ Snow</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Traffic Density */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Car className="w-4 h-4" />
            Traffic Density
          </Label>
          <Select
            value={trafficDensity}
            onValueChange={(v) => setTrafficDensity(v as TrafficDensity)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select traffic density" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="High">High</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Road Type */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Route className="w-4 h-4" />
            Road Type
          </Label>
          <Select value={roadType} onValueChange={(v) => setRoadType(v as RoadType)}>
            <SelectTrigger>
              <SelectValue placeholder="Select road type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Highway">Highway</SelectItem>
              <SelectItem value="City Road">City Road</SelectItem>
              <SelectItem value="Rural">Rural</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Predict Button */}
        <Button
          className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-medium"
          size="lg"
          onClick={onPredict}
          disabled={isLoading || !location}
        >
          {isLoading ? (
            <>
              <Spinner className="w-4 h-4 mr-2" />
              Analyzing...
            </>
          ) : (
            "Predict Risk"
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
