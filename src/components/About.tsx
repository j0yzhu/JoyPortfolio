import { Badge } from "@/components/ui/badge"
import { SectionHeader } from "@/components/SectionHeader"
import { useReveal } from "@/hooks/useReveal"
import mePhoto from "@/assets/photos/Me.jpg"

const skills = [
  {
    category: "Languages",
    items: ["Python", "HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    category: "Libraries & Frameworks",
    items: ["React", "React Native", "Flask", "ORMs", "Tailwind CSS"],
  },
  {
    category: "Practices & Methodologies",
    items: [
      "SDLC",
      "Agile",
      "Unit Testing",
      "Integration Testing",
      "End-to-End Testing",
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      "GitHub",
      "Figma",
      "Microsoft Office",
      "Jira",
      "Power BI",
      "Mastercard Connect",
    ],
  },
  {
    category: "Transferable Skills",
    items: [
      "Analytical Thinking",
      "Problem-Solving",
      "Communication",
      "Collaboration",
    ],
  },
]

export function About() {
  const bioRef = useReveal()
  const skillsRef = useReveal()

  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeader label="About" />

        <div className="mt-14 grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Bio */}
          <div
            ref={bioRef}
            className="reveal space-y-5 leading-relaxed text-muted-foreground"
          >
            <img
              src={mePhoto}
              alt="Joy Zhu"
              className="float-left mr-6 mb-4 h-44 w-44 rounded-full object-cover shadow-md"
              style={{ shapeOutside: "circle(50%)" }}
            />
            <p>
              I’m a Service Desk Analyst in a fast-paced financial environment
              with a Computer Science background from the University of
              Auckland. I handle high-volume technical support, including ATM
              acquiring, while improving workflows through automation and
              data-driven dashboards.
            </p>
            <p>
              Outside of work, I build web and mobile apps focused on real-world
              problems and clean UX/UI. I’m currently exploring AI, data, and
              machine learning, with a growing interest in cybersecurity.
            </p>
            <p>
              I enjoy learning, building, and solving problems, and I’m always open to new opportunities or collaborations.
            </p>
            <p className="text-sm italic">
              Interests — cooking, movies & dramas, running, DIY
              arts & crafts.
            </p>
          </div>

          {/* Skills */}
          <div ref={skillsRef} className="reveal reveal-delay-2">
            <h2
              className="mb-8 font-display text-2xl text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Skills
            </h2>
            <div className="space-y-6">
              {skills.map((group) => (
                <div key={group.category}>
                  <p className="mb-3 font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="font-mono text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
