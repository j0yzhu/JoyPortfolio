import { SectionHeader } from "@/components/SectionHeader"
import { useReveal } from "@/hooks/useReveal"

interface ExperienceItem {
  organization: string
  role: string
  dateRange: string
  description: string | string[]
}

const experiences: ExperienceItem[] = [
  {
    organization: "Banzpay",
    role: "Service Desk Analyst",
    dateRange: "Nov 2025 – Present",
    description:
      "Managed 280+ tickets monthly, consistently meeting SLAs across support and escalations. Cut processing time by 22% by migrating from Excel to Jira with automated workflows, and built a 3-page Power BI dashboard to improve visibility across ATM acquiring and service performance. Streamlined documentation and maintained PCI DSS compliance when handling sensitive payment data.",
  },
  {
    organization: "Datacom",
    role: "Cybersecurity Intern",
    dateRange: "Sept – Nov 2025",
    description:
      "Gained hands-on exposure across GRC, Incident Response, CDOC, and Penetration Testing using tools such as CrowdStrike Falcon and Microsoft Sentinel. Developed threat intelligence mapped to MITRE ATT&CK, identifying adversary TTPs and translating insights into defensive improvements. Delivered a presentation on the ACSC Essential Eight (Patch Applications), assessing control gaps across maturity levels 0–3 and recommending risk mitigation strategies to strengthen security posture.",
  },
  {
    organization: "UN Youth NZ — AYD",
    role: "Logistics Officer",
    dateRange: "Apr 2025",
    description:
      "Supported behind-the-scenes operations at the Aotearoa Youth Declaration event — from setup to catering coordination. Honed skills in planning, teamwork, and real-time problem-solving under time-sensitive conditions.",
  },
  {
    organization: "UN Youth NZ — AMUN",
    role: "Media Officer",
    dateRange: "Mar 2025",
    description:
      "Documented the Auckland Model United Nations conference through photography, capturing key moments of delegates' speeches, debates, and collaborative work. Focused on capturing purpose — ensuring delegates felt seen and celebrated.",
  },
  {
    organization: "Startup Club NZ",
    role: "Marketing Executive",
    dateRange: "Feb – Nov 2024",
    description:
      "Led marketing initiatives growing the club to 1,000+ Instagram followers and 300+ member sign-ups in five weeks. Created consistent, on-brand content with Canva and CapCut, shared across Instagram, Facebook, and LinkedIn.",
  },
  {
    organization: "We the Women Hackfest",
    role: "Scholarship Recipient",
    dateRange: "Jun 2024",
    description:
      "Selected for a full scholarship to this highly competitive hackathon for women in tech. Collaborated with mentors from PwC NZ, ANZ, and Spark to develop solutions addressing UN Global Goal #5 — Gender Equality.",
  },
]

function TimelineItem({ item }: { item: ExperienceItem }) {
  const ref = useReveal()

  return (
    <div ref={ref} className="reveal relative pb-10 pl-8 last:pb-0">
      {/* Timeline dot */}
      <span className="absolute top-1.5 left-0 h-2.5 w-2.5 rounded-full border-2 border-background bg-accent ring-1 ring-accent/30" />

      <div className="mb-1.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3
          className="font-display text-xl leading-snug text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {item.role}
        </h3>
        <span className="shrink-0 font-mono text-xs whitespace-nowrap text-muted-foreground">
          {item.dateRange}
        </span>
      </div>

      <p className="mb-2 text-sm font-medium text-accent">
        {item.organization}
      </p>
      {Array.isArray(item.description) ? (
        <ul className="list-none space-y-1 text-sm leading-relaxed text-muted-foreground">
          {item.description.map((point, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-0.5 shrink-0 text-accent">–</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>
      )}
    </div>
  )
}

export function Experience() {
  return (
    <section id="experience" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeader label="Experience & Leadership" />

        <div className="relative mt-14 max-w-2xl">
          {/* Vertical timeline line */}
          <div className="absolute top-2 bottom-10 left-[4px] w-px bg-border" />

          {experiences.map((item) => (
            <TimelineItem key={item.organization + item.role} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
