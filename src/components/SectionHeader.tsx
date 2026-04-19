import { Separator } from "@/components/ui/separator"

interface SectionHeaderProps {
  label: string
}

export function SectionHeader({ label }: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground shrink-0">
        {label}
      </span>
      <Separator className="flex-1" />
    </div>
  )
}
