import * as React from "react"
import { ChevronDown, Plus } from "lucide-react"
import { ViewEdit, FormSection, FormGroup, FormField } from "@/components/layout/ViewEdit"
import { TableData } from "@/components/data-display/DataTable"

interface ContractEditFormProps {
  isOpen: boolean
  onClose: () => void
  contract?: TableData
}

export function ContractEditForm({ isOpen, onClose, contract }: ContractEditFormProps) {
  const [isSaving, setIsSaving] = React.useState(false)

  const handleSave = () => {
    setIsSaving(true)
    // Simulate save
    setTimeout(() => {
      setIsSaving(false)
      onClose()
    }, 1000)
  }

  return (
    <ViewEdit
      isOpen={isOpen}
      onClose={onClose}
      onSave={handleSave}
      isSaving={isSaving}
      title="Edit Service Contract"
      width="2xl"
    >
      <FormSection title="Contract details">
        <FormGroup>
          <FormField label="Project / Contract name" required>
            <input 
              type="text"
              defaultValue={contract?.projectName || ""}
              className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900"
            />
          </FormField>
          <FormField label="Description">
            <textarea 
              defaultValue={contract?.projectDesc || ""}
              className="w-full h-24 p-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900 resize-none"
            />
          </FormField>
        </FormGroup>
        <div className="mt-4">
          <FormGroup columns={2}>
            <FormField label="Company" required>
              <div className="relative">
                <select 
                  defaultValue={contract?.company || ""}
                  className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] appearance-none pr-8 text-gray-900 transition-colors"
                >
                  <option value="" disabled>Select company</option>
                  <option>TRC Solutions JSC</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
                  <ChevronDown size={14} />
                </div>
              </div>
            </FormField>
            <FormField label="Service owner" required>
              <div className="relative">
                <select 
                  defaultValue={contract?.serviceOwner || ""}
                  className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] appearance-none pr-8 text-gray-900 transition-colors"
                >
                  <option value="" disabled>Select owner</option>
                  <option>Đỗ Hoàn</option>
                  <option>Trương</option>
                  <option>Trần Tú</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
                  <ChevronDown size={14} />
                </div>
              </div>
            </FormField>
          </FormGroup>
        </div>
      </FormSection>

      <div className="mt-8 border-t border-gray-100 pt-6">
        <FormSection title="Timeline & status">
          <FormGroup columns={2}>
            <FormField label="Start date" required>
              <input 
                type="text"
                defaultValue={contract?.startDate || ""}
                className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900"
              />
            </FormField>
            <FormField label="End date" required>
              <input 
                type="text"
                defaultValue={contract?.endDate || ""}
                className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900"
              />
            </FormField>
          </FormGroup>
          <div className="mt-4">
            <FormGroup columns={2}>
              <FormField label="Status" required>
                <div className="relative">
                  <select 
                    defaultValue={contract?.status || ""}
                    className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] appearance-none pr-8 text-gray-900 transition-colors"
                  >
                    <option>No SD created</option>
                    <option>On going</option>
                    <option>Going to expire</option>
                    <option>Completed</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
                    <ChevronDown size={14} />
                  </div>
                </div>
              </FormField>
              <FormField label="Service delivery">
                <input 
                  type="number"
                  min="0"
                  defaultValue={contract?.serviceDelivery || 0}
                  className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900"
                />
              </FormField>
            </FormGroup>
          </div>
        </FormSection>
      </div>
    </ViewEdit>
  )
}
