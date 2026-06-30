import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

export interface PopupViewFormProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  footer?: React.ReactNode
  width?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl"
}

export function PopupViewForm({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  footer,
  width = "lg"
}: PopupViewFormProps) {
  
  // Prevent body scroll when popup is open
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
    "2xl": "max-w-2xl",
    "3xl": "max-w-3xl",
    "4xl": "max-w-4xl",
  }[width]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/40 transition-opacity"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div 
        className={cn(
          "relative w-full bg-white shadow-2xl flex flex-col transform transition-transform rounded-xl overflow-hidden max-h-[calc(100vh-2rem)]",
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
          <div className="mx-auto space-y-8">
            {children}
          </div>
        </div>

        {/* Footer */}
        {footer && (
          <div className="px-6 py-4 flex-shrink-0 bg-white border-t border-gray-100">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

// Re-export form helpers from ViewForm so they can be imported directly from PopupViewForm if preferred
export { FormSection, FormGroup, FormField } from "./ViewForm"
