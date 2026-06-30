import * as React from "react"
import { ViewAddDetail, FormSection, FormGroup, FormField } from "@/components/layout/ViewAddDetail"

interface ContractAddDetailFormProps {
  isOpen: boolean
  onClose: () => void
}

export function ContractAddDetailForm({ isOpen, onClose }: ContractAddDetailFormProps) {
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleSubmit = () => {
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      onClose()
    }, 1000)
  }

  return (
    <ViewAddDetail
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      title="Add Detail Request"
      width="half"
    >
      <FormSection title="Request Information">
        <FormGroup columns={2}>
          <FormField label="Item Name" required>
            <input 
              type="text"
              className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900"
              placeholder="Enter item name"
            />
          </FormField>
          <FormField label="Amount" required>
            <input 
              type="number"
              min="0"
              className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900"
              placeholder="0"
            />
          </FormField>
        </FormGroup>
        
        <div className="mt-4">
          <FormGroup>
            <FormField label="Notes">
              <textarea 
                className="w-full h-24 p-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900 resize-none"
                placeholder="Additional notes..."
              />
            </FormField>
          </FormGroup>
        </div>
      </FormSection>
    </ViewAddDetail>
  )
}
