import { AlertTriangle, Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-destructive to-orange-500 text-white">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">SafeRoute AI</h3>
                <p className="text-xs text-muted-foreground">Traffic Risk Predictor</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">
              A machine learning powered traffic accident risk prediction system. 
              Analyzing real-time conditions to help you stay safe on the road.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#predictor" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Risk Predictor
                </a>
              </li>
              <li>
                <a href="#map" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Interactive Map
                </a>
              </li>
              <li>
                <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  About Project
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-accent hover:bg-accent/80 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-accent hover:bg-accent/80 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-accent hover:bg-accent/80 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            2024 SafeRoute AI. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with Next.js, Tailwind CSS, and Leaflet
          </p>
        </div>
      </div>
    </footer>
  )
}
