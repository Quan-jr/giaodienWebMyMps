import * as React from "react"
import { cn } from "@/lib/utils"

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  indicatorColor?: string
}

export function ProgressBar({
  className,
  value,
  max = 100,
  indicatorColor = "bg-green-500",
  ...props
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div className={cn("flex flex-col gap-1", className)} {...props}>
      <span className="text-xs font-medium text-gray-700">{percentage}%</span>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className={cn("h-full transition-all duration-300 ease-in-out", indicatorColor)}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
