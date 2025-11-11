"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section id="contact" className="py-24 px-4 bg-primary text-primary-foreground">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up text-balance">
          Ready to create stunning animations?
        </h2>
        <p className="text-lg md:text-xl mb-8 opacity-90 animate-fade-in-up animation-delay-200 text-pretty leading-relaxed">
          Join thousands of creative teams using Motion to build engaging experiences
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-400">
          <Button size="lg" variant="secondary" className="group transition-all hover:scale-105 hover:shadow-lg">
            Get started—it's free
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all hover:scale-105 bg-transparent"
          >
            Contact sales
          </Button>
        </div>
      </div>
    </section>
  )
}
