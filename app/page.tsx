import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Stats } from "@/components/stats"
import { CTA } from "@/components/cta"
import { Navigation } from "@/components/navigation"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Features />
      <Stats />
      <CTA />
    </main>
  )
}
