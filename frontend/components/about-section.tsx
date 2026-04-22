import { ShieldCheck, Clock, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const benefits = [
  {
    icon: ShieldCheck,
    title: "Stay Safe",
    description: "Get real-time risk assessments before you travel to make informed decisions about your route.",
  },
  {
    icon: Clock,
    title: "Plan Ahead",
    description: "Check conditions for any time of day to find the safest time for your journey.",
  },
  {
    icon: MapPin,
    title: "Know Your Area",
    description: "Identify high-risk zones and accident hotspots in your region to avoid dangerous areas.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-16 bg-accent/30 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Why Use SafeRoute?</h2>
          <p className="text-muted-foreground">
            Make smarter travel decisions with instant risk insights tailored to your location and conditions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="bg-card border-border text-center">
              <CardContent className="pt-8 pb-6">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mx-auto mb-4">
                  <benefit.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
