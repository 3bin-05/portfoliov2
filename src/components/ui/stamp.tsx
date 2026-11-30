import { Trophy } from "lucide-react"
import { Awards } from "@/components/ui/award"
import { cn } from "@/lib/utils"

interface HackathonStampProps {
  title: string
  subtitle?: string
  recipient?: string
  date?: string
  className?: string
}

/**
 * Circular serrated hackathon award stamp styled to match the portfolio's
 * obsidian & warm cream/gold (#DCCFB3) aesthetic.
 */
export function HackathonStamp({
  title,
  subtitle,
  recipient,
  date,
  className,
}: HackathonStampProps) {
  return (
    <Awards
      variant="stamp"
      title={title}
      subtitle={subtitle}
      recipient={recipient}
      date={date}
      customIcon={<Trophy className="h-3.5 w-3.5 text-[#DCCFB3]" />}
      className={cn("h-24 w-24 sm:h-28 sm:w-28", className)}
    />
  )
}

export function Component() {
  return (
    <Awards
      variant="stamp"
      title="Excellence Award"
      subtitle="Outstanding Performance"
      recipient="Ebin Reji"
      date="2025"
    />
  )
}
