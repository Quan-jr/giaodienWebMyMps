import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/Button"

export interface ViewFormProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  footer?: React.ReactNode
  width?: "sm" | "md" | "lg" | "xl" | "half"
}

export function ViewForm({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  footer,
  width = "half"
}: ViewFormProps) {
  
  // Prevent body scroll when panel is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  if (!isOpen) return null

  const widthClass = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    half: "max-w-[calc(50vw-2rem)]" // Takes half screen width minus margins
  }[width]

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/30 transition-opacity"
        onClick={onClose}
      />
      
      <div 
        className={cn(
          "relative w-full h-[calc(100%-2rem)] m-4 bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out rounded-xl overflow-hidden",
          widthClass
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 flex-shrink-0">
          <h2 className="text-[15px] font-bold text-gray-800 uppercase tracking-wide">
            {title}
          </h2>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-md bg-[#ff4d4f] text-white hover:bg-[#ff7875] transition-colors shadow-sm"
          >
            <X size={16} strokeWidth={2.5} />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto bg-white p-6">
          <div className="max-w-3xl mx-auto space-y-8">
            {children}
          </div>
        </div>

        {/* Footer */}
        {footer && (
          <div className="px-6 py-4 flex-shrink-0 bg-white">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

/* =====================================================================
   HELPER COMPONENTS FOR FORM SECTIONS
   ===================================================================== */

export function FormSection({ title, children, action }: { title?: string, children: React.ReactNode, action?: React.ReactNode }) {
  return (
    <div className="space-y-4">
      {title && (
        <div className="flex items-center justify-between pb-1 mb-2">
          <h3 className="text-[14px] font-bold text-gray-700 uppercase tracking-wider">
            {title}
          </h3>
          {action && action}
        </div>
      )}
      <div className="space-y-4">
        {children}
      </div>
    </div>
  )
}

export function FormGroup({ children, columns = 1 }: { children: React.ReactNode, columns?: 1 | 2 }) {
  return (
    <div className={cn(
      "grid gap-5",
      columns === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
    )}>
      {children}
    </div>
  )
}

export function FormField({ 
  label, 
  required, 
  children 
}: { 
  label: string, 
  required?: boolean, 
  children: React.ReactNode 
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
        {required && <span className="text-[#ff4d4f] font-bold text-sm leading-none">*</span>}
        {label}
      </label>
      {children}
    </div>
  )
}
