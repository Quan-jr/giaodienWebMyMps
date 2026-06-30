import * as React from "react"
import { ViewForm, ViewFormProps, FormSection, FormGroup, FormField } from "./ViewForm"
import { Button } from "@/components/ui/Button"

export interface ViewAddDetailProps extends Omit<ViewFormProps, "footer"> {
  onSubmit?: () => void
  onCancel?: () => void
  isSubmitting?: boolean
  submitLabel?: string
  cancelLabel?: string
}

export function ViewAddDetail({
  isOpen,
  onClose,
  title,
  children,
  width = "half",
  onSubmit,
  onCancel,
  isSubmitting,
  submitLabel = "Add",
  cancelLabel = "Cancel",
  ...props
}: ViewAddDetailProps) {
  
  const handleCancel = onCancel || onClose
  
  return (
    <ViewForm
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      width={width}
      footer={
        <div className="flex items-center justify-between mt-2">
          <Button 
            variant="outline" 
            onClick={handleCancel}
            className="px-6 text-gray-700 border-gray-300 font-medium shadow-sm hover:bg-gray-50 h-10 rounded-md"
            disabled={isSubmitting}
          >
            {cancelLabel}
          </Button>
          <Button 
            onClick={onSubmit}
            className="bg-[#1A56DB] hover:bg-[#1E429F] text-white px-6 font-medium shadow-sm h-10 rounded-md"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Adding..." : submitLabel}
          </Button>
        </div>
      }
      {...props}
    >
      {children}
    </ViewForm>
  )
}

// Re-export layout helpers for easy usage
export { FormSection, FormGroup, FormField }
