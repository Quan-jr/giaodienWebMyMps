import * as React from "react"
import { PopupViewForm, PopupViewFormProps, FormSection, FormGroup, FormField } from "./PopupViewForm"
import { Button } from "@/components/ui/Button"

export interface ViewEditProps extends Omit<PopupViewFormProps, "footer"> {
  onSave?: () => void
  onCancel?: () => void
  isSaving?: boolean
  saveLabel?: string
  cancelLabel?: string
}

export function ViewEdit({
  isOpen,
  onClose,
  title,
  children,
  width = "2xl",
  onSave,
  onCancel,
  isSaving,
  saveLabel = "Save changes",
  cancelLabel = "Cancel",
  ...props
}: ViewEditProps) {
  
  const handleCancel = onCancel || onClose
  
  return (
    <PopupViewForm
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      width={width}
      footer={
        <div className="flex items-center justify-between mt-1">
          <Button 
            variant="outline" 
            onClick={handleCancel}
            className="px-6 text-gray-700 border-gray-300 font-medium shadow-sm hover:bg-gray-50 h-10 rounded-md"
            disabled={isSaving}
          >
            {cancelLabel}
          </Button>
          <Button 
            onClick={onSave}
            className="bg-[#1A56DB] hover:bg-[#1E429F] text-white px-6 font-medium shadow-sm h-10 rounded-md"
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : saveLabel}
          </Button>
        </div>
      }
      {...props}
    >
      {children}
    </PopupViewForm>
  )
}

// Re-export layout helpers for easy usage
export { FormSection, FormGroup, FormField }
