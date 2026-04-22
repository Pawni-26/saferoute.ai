"use client"

import { History, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import type { Prediction } from "@/lib/types"

interface RecentPredictionsProps {
  predictions: Prediction[]
  onSelectPrediction: (prediction: Prediction) => void
}

export function RecentPredictions({ predictions, onSelectPrediction }: RecentPredictionsProps) {
  const riskColors = {
    low: "bg-green-500",
    medium: "bg-yellow-500",
    high: "bg-red-500",
  }

  const riskBadgeColors = {
    low: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
    medium: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20",
    high: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  }

  if (predictions.length === 0) {
    return null
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <History className="w-5 h-5 text-primary" />
          Recent Predictions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[200px] pr-4">
          <div className="space-y-3">
            {predictions.map((prediction) => (
              <button
                key={prediction.id}
                onClick={() => onSelectPrediction(prediction)}
                className="w-full p-3 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors text-left group"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium truncate max-w-[150px]">
                      {prediction.input.location}
                    </span>
                  </div>
                  <Badge className={cn("border", riskBadgeColors[prediction.riskLevel])}>
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full mr-1.5 inline-block",
                        riskColors[prediction.riskLevel]
                      )}
                    />
                    {prediction.probability}%
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{prediction.likelyCause}</span>
                  <span>{prediction.timestamp.toLocaleTimeString()}</span>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
