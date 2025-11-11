"use client"

import { Card } from "@/components/ui/card"
import { Zap, Palette, Layers, Smartphone } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Create animations in seconds with our intuitive interface and powerful tools.",
  },
  {
    icon: Palette,
    title: "Beautiful Design",
    description: "Stunning pre-built templates and customizable components for any project.",
  },
  {
    icon: Layers,
    title: "Layer Control",
    description: "Advanced layering system for complex animations and precise control.",
  },
  {
    icon: Smartphone,
    title: "Fully Responsive",
    description: "Animations that look perfect on every device, from mobile to desktop.",
  },
]

export function Features() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            features.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index])
              }, index * 150)
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" ref={sectionRef} className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Everything you need</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Powerful features designed to help you create amazing animations without the complexity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const isVisible = visibleCards.includes(index)

            return (
              <Card
                key={index}
                className={`p-6 hover:shadow-lg transition-all duration-500 hover:-translate-y-2 border-2 hover:border-primary/50 ${
                  isVisible ? "animate-scale-in" : "opacity-0"
                }`}
                style={{ animationDelay: "0ms" }}
              >
                <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
