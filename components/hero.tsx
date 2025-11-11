"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { useEffect, useRef } from "react"

export function Hero() {
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const scrolled = window.scrollY
        imageRef.current.style.transform = `translateY(${scrolled * 0.5}px)`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-background to-background" />
        <div
          ref={imageRef}
          className="absolute top-20 right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-float"
        />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float animation-delay-400" />
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-8 animate-fade-in opacity-0">
            <Sparkles className="h-4 w-4" />
            <span>Superfast motion for every team</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up opacity-0 animation-delay-200 text-balance">
            Create stunning
            <span className="block text-primary">animations</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up opacity-0 animation-delay-400 text-pretty leading-relaxed">
            Build beautiful, engaging experiences with smooth animations that captivate your audience. No coding
            required.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up opacity-0 animation-delay-600">
            <Button size="lg" className="group transition-all hover:scale-105 hover:shadow-lg">
              Try for free
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="transition-all hover:scale-105 bg-transparent">
              View demo
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 animate-fade-in opacity-0 animation-delay-800">
            <p className="text-sm text-muted-foreground mb-6">Trusted by creative teams at</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              {["Google", "Ramp", "Perplexity", "Dept", "TikTok"].map((company, index) => (
                <div
                  key={company}
                  className="text-xl font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
