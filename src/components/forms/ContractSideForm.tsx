import * as React from "react"
import { ChevronDown, Plus } from "lucide-react"
import { PopupViewForm, FormSection, FormGroup, FormField } from "@/components/layout/PopupViewForm"
import { Button } from "@/components/ui/Button"

interface ContractSideFormProps {
  isOpen: boolean
  onClose: () => void
}

export function ContractSideForm({ isOpen, onClose }: ContractSideFormProps) {
  return (
    <PopupViewForm
      isOpen={isOpen}
      onClose={onClose}
      title="Add Service Contract"
      width="2xl"
      footer={
        <div className="flex items-center justify-between mt-2">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="px-6 text-gray-700 border-gray-300 font-medium shadow-sm hover:bg-gray-50 h-10 rounded-md"
          >
            Cancel
          </Button>
          <Button className="bg-[#1A56DB] hover:bg-[#1E429F] text-white px-6 font-medium shadow-sm h-10 rounded-md">
            Create
          </Button>
        </div>
      }
    >
      {/* Section 1: Contract Details */}
      <FormSection title="Contract details">
        <FormGroup>
          <FormField label="Project / Contract name" required>
            <input 
              type="text"
              className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900"
              placeholder="Enter contract name"
            />
          </FormField>
          <FormField label="Description">
            <textarea 
              className="w-full h-24 p-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900 resize-none"
              placeholder="Enter short description"
            />
          </FormField>
        </FormGroup>
        <div className="mt-4">
          <FormGroup columns={2}>
            <FormField label="Company" required>
              <div className="relative">
                <select className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] appearance-none pr-8 text-gray-900 transition-colors">
                  <option value="" disabled selected>Select company</option>
                  <option>TRC Solutions JSC</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
                  <ChevronDown size={14} />
                </div>
              </div>
            </FormField>
            <FormField label="Service owner" required>
              <div className="relative">
                <select className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] appearance-none pr-8 text-gray-900 transition-colors">
                  <option value="" disabled selected>Select owner</option>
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
        {/* Section 2: Timeline & Status */}
        <FormSection 
          title="Timeline & status"
          action={
            <Button size="sm" className="bg-[#1A56DB] hover:bg-[#1E429F] text-white gap-1.5 h-8 text-[13px] rounded-full px-4 font-medium shadow-sm">
              <Plus size={16} strokeWidth={2.5} /> Add detail
            </Button>
          }
        >
          <FormGroup columns={2}>
            <FormField label="Start date" required>
              <input 
                type="date"
                className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900"
              />
            </FormField>
            <FormField label="End date" required>
              <input 
                type="date"
                className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900"
              />
            </FormField>
          </FormGroup>
          <div className="mt-4">
            <FormGroup columns={2}>
              <FormField label="Status" required>
                <div className="relative">
                  <select className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] appearance-none pr-8 text-gray-900 transition-colors">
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
                  className="w-full h-10 px-3 rounded-md border-transparent bg-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[13px] transition-colors text-gray-900"
                  placeholder="0"
                />
              </FormField>
            </FormGroup>
          </div>
        </FormSection>
      </div>
    </PopupViewForm>
  )
}
