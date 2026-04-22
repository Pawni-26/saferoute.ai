"use client"

import { Shield, Zap, MapPin } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Stay Safe",
    description: "Know before you go",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Get answers in seconds",
  },
  {
    icon: MapPin,
    title: "Any Location",
    description: "Check anywhere on the map",
  },
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-accent/50 to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,transparent_49%,var(--border)_50%,transparent_51%,transparent_100%)] bg-[length:80px_80px] opacity-30" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,transparent_49%,var(--border)_50%,transparent_51%,transparent_100%)] bg-[length:80px_80px] opacity-30" />
      
      <div className="container mx-auto px-4 py-16 md:py-24 relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Live Risk Analysis
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight text-balance">
            Predict Traffic Accident{" "}
            <span className="text-primary">Risk Instantly</span>
          </h1>
          
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Check the risk level for any location based on current weather, traffic, 
            and road conditions. Plan safer trips with confidence.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-center gap-3 px-4 py-2 rounded-full bg-card border border-border"
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10">
                  <feature.icon className="w-4 h-4 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground">{feature.title}</p>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
