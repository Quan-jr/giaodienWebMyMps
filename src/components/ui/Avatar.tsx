import * as React from "react"
import { cn } from "@/lib/utils"

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string
  alt?: string
  fallback?: string
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt, fallback, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative flex h-8 w-8 shrink-0 overflow-hidden rounded-full",
          className
        )}
        {...props}
      >
        {src ? (
          <img
            className="aspect-square h-full w-full object-cover"
            alt={alt || "Avatar"}
            src={src}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-blue-600 text-white text-xs font-medium">
            {fallback || "??"}
          </div>
        )}
      </div>
    )
  }
)
Avatar.displayName = "Avatar"
