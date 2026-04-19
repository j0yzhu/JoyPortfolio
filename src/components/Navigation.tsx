import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border/50 py-3"
          : "py-5"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#hero"
          className="font-display text-accent text-base tracking-tight hover:opacity-80 transition-opacity"
        >
          Home
        </a>

        {/* Desktop links */}
        <div className="hidden sm:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile: hamburger */}
        <div className="flex sm:hidden items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="h-8 w-8"
          >
            <span className="flex flex-col gap-1.5 w-4">
              <span
                className={`block h-px bg-foreground transition-transform duration-200 ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`}
              />
              <span
                className={`block h-px bg-foreground transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-px bg-foreground transition-transform duration-200 ${menuOpen ? "-translate-y-[9px] -rotate-45" : ""}`}
              />
            </span>
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="sm:hidden bg-background/95 backdrop-blur-md border-b border-border/50 px-6 pb-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
