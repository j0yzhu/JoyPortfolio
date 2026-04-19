import { useState } from "react"
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react"

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/SectionHeader"
import { useReveal } from "@/hooks/useReveal"

interface Project {
  title: string
  dateRange: string
  description: string
  techStack: string[]
  images: string[]
  githubUrl: string
  demoUrl?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    title: "Chore Notifier",
    dateRange: "Jan 2026",
    description:
      "A household chore management app with IoT integration and automated notifications. Built the full React frontend — chore scheduling, assignee management, and a snooze/complete workflow — backed by a C# .NET API. Integrates with smart home devices to trigger physical alerts when chores are overdue.",
    techStack: ["React", "TypeScript", "C# .NET", "React Query", "Tailwind CSS"],
    images: ["/ChoreApp1.png", "/ChoreApp2.png"],
    githubUrl: "https://github.com/Eli-Chandler/chore-notifier",
  },
  {
    title: "Loop",
    dateRange: "Mar – Jul 2025",
    description:
      "Capstone project — a cross-platform mobile app designed to support neurodivergent students at the University of Auckland. Provides interest-based communities, personalised profiles, events, announcements, and messaging in a clean, accessible interface. As tech lead, I built RESTful APIs in Flask with PostgreSQL, developed reusable React Native UI components, and deployed on AWS (ECS, ECR, ELB, S3, RDS).",
    techStack: [
      "Flask",
      "PostgreSQL",
      "React Native",
      "TypeScript",
      "AWS",
      "Docker",
    ],
    images: ["/LoopPoster.png", "/loopPg1.png", "/loopPg2.png"],
    githubUrl: "https://github.com/j0yzhu/Loop",
    demoUrl: "https://www.youtube.com/watch?v=dBi7D7Ndiqs",
    featured: true,
  },
]

function ImageCarousel({
  images,
  title,
}: {
  images: string[]
  title: string
}) {
  const [idx, setIdx] = useState(0)
  const multi = images.length > 1

  return (
    <div className="relative w-full h-full overflow-hidden bg-muted group/img">
      <img
        src={images[idx]}
        alt={`${title} screenshot ${idx + 1}`}
        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
      />
      {multi && (
        <>
          <button
            onClick={() => setIdx((i) => (i - 1 + images.length) % images.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/70 hover:bg-background/90 rounded-full p-1 opacity-0 group-hover/img:opacity-100 transition-opacity"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setIdx((i) => (i + 1) % images.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/70 hover:bg-background/90 rounded-full p-1 opacity-0 group-hover/img:opacity-100 transition-opacity"
            aria-label="Next image"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${i === idx ? "bg-accent" : "bg-foreground/30"}`}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function ProjectCard({
  project,
  reversed,
}: {
  project: Project
  reversed?: boolean
}) {
  const ref = useReveal()

  return (
    <article ref={ref} className="reveal group">
      <Card className="overflow-hidden border-border/60 hover:border-accent/40 transition-colors duration-300 hover:shadow-lg">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 ${reversed ? "lg:[&>*:first-child]:order-last" : ""}`}
        >
          {/* Image */}
          <div className="relative aspect-video lg:aspect-auto lg:min-h-[280px]">
            <ImageCarousel images={project.images} title={project.title} />
          </div>

          {/* Content */}
          <CardContent className="p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3
                  className="font-display text-2xl text-foreground leading-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {project.title}
                </h3>
                <span className="font-mono text-xs text-muted-foreground whitespace-nowrap mt-1 shrink-0">
                  {project.dateRange}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="font-mono text-xs"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex gap-3 flex-wrap">
              <Button asChild variant="outline" size="sm">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon className="h-3.5 w-3.5 mr-1.5" />
                  GitHub
                </a>
              </Button>
              {project.demoUrl && (
                <Button asChild variant="ghost" size="sm">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                    Demo
                  </a>
                </Button>
              )}
            </div>
          </CardContent>
        </div>
      </Card>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projects" className="py-28 px-6 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label="Projects" />

        <div className="mt-14 flex flex-col gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} reversed={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
