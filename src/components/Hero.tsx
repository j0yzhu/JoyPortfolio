import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { ShaderCanvas } from "./ShaderCanvas"

export function Hero() {
  const nameRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = [nameRef.current, subRef.current, ctaRef.current]
    const delays = [0, 120, 240]
    els.forEach((el, i) => {
      if (!el) return
      setTimeout(() => {
        el.style.opacity = "1"
        el.style.transform = "translateY(0)"
      }, delays[i])
    })
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 pt-20 overflow-hidden"
    >
      <ShaderCanvas />
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <div
          ref={subRef}
          style={{
            opacity: 0,
            transform: "translateY(16px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
          className="mb-4"
        >
        </div>

        <h1
          ref={nameRef}
          style={{
            opacity: 0,
            transform: "translateY(24px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
          }}
          className="text-[clamp(5rem,14vw,10rem)] leading-[0.92] tracking-tight text-foreground"
        >
          Joy
          <br />
          Zhu.
        </h1>

        <div
          ref={ctaRef}
          style={{
            opacity: 0,
            transform: "translateY(16px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
          className="mt-8 max-w-2xl"
        >
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            Service Desk Analyst | Creative Developer
          </p>
          <div className="flex gap-3 flex-wrap">
            <Button asChild variant="default" size="lg">
              <a href="#projects">View Work</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute z-10 bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground/50">
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </div>
    </section>
  )
}
