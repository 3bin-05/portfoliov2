"use client"

import { useState } from "react"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"

interface ThemeToggleProps {
  className?: string
  isDark?: boolean
  onToggle?: () => void
  onMouseEnter?: () => void
}

export function ThemeToggle({
  className,
  isDark: controlledIsDark,
  onToggle,
  onMouseEnter,
}: ThemeToggleProps) {
  const [internalDark, setInternalDark] = useState(true)
  const isDark = controlledIsDark ?? internalDark

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    if (onToggle) {
      onToggle()
    } else {
      setInternalDark((prev) => !prev)
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      onMouseEnter={onMouseEnter}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "flex w-16 h-8 p-1 rounded-full cursor-pointer transition-all duration-300 shrink-0 no-gold-hover",
        isDark
          ? "bg-[#0c0c0c] border border-[#DCCFB3]/25 hover:border-[#DCCFB3]/50"
          : "bg-[var(--bg-elevated)] border border-black/15 hover:border-black/30",
        className
      )}
    >
      <div className="flex justify-between items-center w-full">
        <div
          className={cn(
            "flex justify-center items-center w-6 h-6 rounded-full transition-transform duration-300",
            isDark
              ? "translate-x-0 bg-[#DCCFB3]/15 border border-[#DCCFB3]/35"
              : "translate-x-8 bg-white shadow-xs border border-black/10"
          )}
        >
          {isDark ? (
            <Moon className="w-3.5 h-3.5 text-[#DCCFB3]" strokeWidth={1.75} />
          ) : (
            <Sun className="w-3.5 h-3.5 text-[#161616]" strokeWidth={1.75} />
          )}
        </div>
        <div
          className={cn(
            "flex justify-center items-center w-6 h-6 rounded-full transition-transform duration-300",
            isDark ? "bg-transparent" : "-translate-x-8"
          )}
        >
          {isDark ? (
            <Sun
              className="w-3.5 h-3.5 text-[var(--text-secondary)]"
              strokeWidth={1.75}
            />
          ) : (
            <Moon
              className="w-3.5 h-3.5 text-[var(--text-secondary)]"
              strokeWidth={1.75}
            />
          )}
        </div>
      </div>
    </button>
  )
}
