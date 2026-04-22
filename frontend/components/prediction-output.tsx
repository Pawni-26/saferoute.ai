"use client"

import { AlertTriangle, TrendingUp, Lightbulb, Clock, User, Wrench, MapPinned } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Prediction } from "@/lib/types"

interface PredictionOutputProps {
  prediction: Prediction | null
  isInHotspot: boolean
}

export function PredictionOutput({ prediction, isInHotspot }: PredictionOutputProps) {
  if (!prediction) {
    return (
      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingUp className="w-5 h-5 text-primary" />
            Prediction Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">
              Enter location details and click &quot;Predict Risk&quot; to see results
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const riskColors = {
    low: "bg-green-500",
    medium: "bg-yellow-500",
    high: "bg-red-500",
  }

  const riskBgColors = {
    low: "bg-green-500/10 border-green-500/20",
    medium: "bg-yellow-500/10 border-yellow-500/20",
    high: "bg-red-500/10 border-red-500/20",
  }

  const riskTextColors = {
    low: "text-green-600 dark:text-green-400",
    medium: "text-yellow-600 dark:text-yellow-400",
    high: "text-red-600 dark:text-red-400",
  }

  const causeIcons = {
    "Human Error": User,
    "Road Condition": MapPinned,
    "Vehicle Issue": Wrench,
  }

  const CauseIcon = causeIcons[prediction.likelyCause]

  return (
    <Card className="h-fit animate-in fade-in slide-in-from-bottom-4 duration-500">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <TrendingUp className="w-5 h-5 text-primary" />
          Prediction Results
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Hotspot Warning */}
        {isInHotspot && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 animate-pulse">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">
              ⚠ High accident risk zone (near highway)
            </span>
          </div>
        )}

        {/* Probability */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">Accident Probability</p>
          <div
            className={cn(
              "text-5xl font-bold transition-all duration-500",
              riskTextColors[prediction.riskLevel]
            )}
          >
            {prediction.probability}%
          </div>
        </div>

        {/* Risk Level Badge */}
        <div className="flex justify-center">
          <Badge
            className={cn(
              "text-sm px-4 py-1 capitalize border",
              riskBgColors[prediction.riskLevel],
              riskTextColors[prediction.riskLevel]
            )}
          >
            <span
              className={cn(
                "w-2 h-2 rounded-full mr-2 inline-block",
                riskColors[prediction.riskLevel]
              )}
            />
            {prediction.riskLevel} Risk
          </Badge>
        </div>

        {/* Likely Cause */}
        <div
          className={cn(
            "p-4 rounded-lg border",
            riskBgColors[prediction.riskLevel]
          )}
        >
          <p className="text-sm text-muted-foreground mb-2">Likely Cause</p>
          <div className="flex items-center gap-2">
            <CauseIcon className={cn("w-5 h-5", riskTextColors[prediction.riskLevel])} />
            <span className="font-medium">{prediction.likelyCause}</span>
          </div>
        </div>

        {/* Insight */}
        <div className="p-4 rounded-lg bg-muted/50 border border-border">
          <div className="flex items-start gap-2">
            <Lightbulb className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm">{prediction.insight}</p>
          </div>
        </div>

        {/* Timestamp */}
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>
            Predicted at {prediction.timestamp.toLocaleTimeString()}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
