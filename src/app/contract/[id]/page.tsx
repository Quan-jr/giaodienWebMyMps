"use client"

import * as React from "react"
import { 
  TwoColumnDetailView, 
  DetailLeftHeader, 
  DetailGroup, 
  DetailField, 
  DetailRightTabs 
} from "@/components/layout/DetailView"
import { FileText, ChevronRight } from "lucide-react"
import { MOCK_DATA } from "@/lib/mockData"
import { ContractEditForm } from "@/components/forms/ContractEditForm"
import { ContractAddDetailForm } from "@/components/forms/ContractAddDetailForm"
import { ViewPopupDetail } from "@/components/layout/ViewPopupDetail"
import { Button } from "@/components/ui/Button"

export default function ContractDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = React.use(params)
  const [activeTab, setActiveTab] = React.useState("request")
  const [isEditOpen, setIsEditOpen] = React.useState(false)
  const [isAddDetailOpen, setIsAddDetailOpen] = React.useState(false)
  const [selectedRequest, setSelectedRequest] = React.useState<any>(null)

  const mockRequests = [
    { id: 1, name: "TRẦN THÙY LINH", desc: "Hóa đơn thuê máy 2026", date: "24-Apr-2026 03:08:03" },
    { id: 2, name: "TRẦN THÙY LINH", desc: "Hóa đơn thuê máy tính (từ 1/4/2025 đến 31/3/2026)", date: "18-Apr-2025 09:55:56" },
    { id: 3, name: "TRẦN THÙY LINH", desc: "Hóa đơn màn hình", date: "01-Apr-2025 04:20:09" }
  ]

  const contract = MOCK_DATA.find(c => c.id === resolvedParams.id)

  if (!contract) {
    return (
      <div className="flex h-full items-center justify-center bg-gray-50 text-gray-500">
        Contract not found
      </div>
    )
  }

  return (
    <>
      <TwoColumnDetailView
        leftContent={
          <>
            <DetailLeftHeader 
              title={`${contract.projectName} - ${contract.projectDesc}`}
              onEdit={() => setIsEditOpen(true)}
              onDelete={() => {
                if (window.confirm("Are you sure you want to delete this contract?")) {
                  console.log("Delete contract", contract.id);
                  // handle deletion logic here
                }
              }}
            >
              <div className="flex items-center gap-4 text-gray-700">
                <div><span className="text-gray-500">Sr Status:</span> <span className="font-medium">New</span></div>
                <div><span className="text-gray-500">Approval status:</span> <span className="font-medium">Pending</span></div>
              </div>
              <div className="text-gray-700 mt-1">
                <span className="text-gray-500">Process Status:</span> <span className="font-medium">Draft</span>
              </div>
            </DetailLeftHeader>

          <DetailGroup title="Contract Information">
            <DetailField 
              label="PROJECT" 
              value={<span className="text-gray-900 leading-snug line-clamp-2">{contract.projectName} - {contract.projectDesc}</span>} 
            />
            <DetailField 
              label="COMPANY" 
              value={contract.company} 
            />
            <DetailField 
              label="STATUS" 
              value={<span className="font-medium">{contract.status}</span>} 
            />
            <DetailField 
              label="SERVICE OWNER" 
              value={contract.serviceOwner} 
            />
            <DetailField 
              label="SERVICE DELIVERY" 
              value={contract.serviceDelivery} 
            />
          </DetailGroup>

          <DetailGroup title="Timeline & Progress">
            <DetailField 
              label="START DATE" 
              value={contract.startDate} 
            />
            <DetailField 
              label="END DATE" 
              value={contract.endDate} 
            />
            <DetailField 
              label="REMAINING TIME (%)" 
              value={
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-medium">{contract.remainingTime}%</span>
                  <div className="h-1.5 w-16 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: `${contract.remainingTime}%` }} />
                  </div>
                </div>
              } 
            />
            <DetailField 
              label="PROCESS (%)" 
              value={
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-medium">{contract.process}%</span>
                  <div className="h-1.5 w-16 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gray-300 rounded-full" style={{ width: `${contract.process}%` }} />
                  </div>
                </div>
              } 
            />
          </DetailGroup>
        </>
      }
      
      rightContent={
        <>
          <DetailRightTabs
            tabs={[
              { id: "request", label: "REQUEST DETAIL", count: 4 },
              { id: "expense", label: "EXPENSE", count: 3 },
              { id: "payment", label: "PAYMENT", count: 3 },
              { id: "asset", label: "ASSET", count: 2 },
              { id: "service", label: "SERVICE", count: 2 }
            ]}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onAdd={() => setIsAddDetailOpen(true)}
          />
          
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {activeTab === "request" && (
              <div className="space-y-4">
                {mockRequests.map((req) => (
                  <div 
                    key={req.id}
                    onClick={() => setSelectedRequest(req)}
                    className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm flex items-start justify-between group hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1.5 uppercase tracking-wide text-sm">{req.name}</h3>
                      <p className="text-gray-600 text-sm">{req.desc}</p>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                      <span className="text-[12px] text-gray-400 font-medium">{req.date}</span>
                      <div className="h-8 w-8 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                        <FileText size={16} />
                      </div>
                    </div>
                  </div>
                ))}
                
              </div>
            )}
            
            {activeTab !== "request" && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <FileText size={48} className="text-gray-200 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-1">No data available</h3>
                <p className="text-gray-500">There are no records in the {activeTab.toUpperCase()} tab yet.</p>
              </div>
            )}
          </div>
        </>
      }
    />
    <ContractEditForm 
      isOpen={isEditOpen} 
      onClose={() => setIsEditOpen(false)} 
      contract={contract} 
    />
    <ContractAddDetailForm
      isOpen={isAddDetailOpen}
      onClose={() => setIsAddDetailOpen(false)}
    />
    <ViewPopupDetail
      isOpen={!!selectedRequest}
      onClose={() => setSelectedRequest(null)}
      title="CHI TIẾT YÊU CẦU"
      width="3xl"
      footer={
        <Button variant="outline" onClick={() => setSelectedRequest(null)}>
          Đóng
        </Button>
      }
    >
      {selectedRequest && (
        <div className="flex flex-col gap-6">
          <DetailGroup title="Contact Information">
            <DetailField 
              label="Người yêu cầu" 
              value={selectedRequest.name} 
            />
            <DetailField 
              label="Ngày tạo" 
              value={selectedRequest.date} 
            />
          </DetailGroup>
          <DetailGroup title="Request Content">
            <DetailField 
              label="Nội dung" 
              value={selectedRequest.desc} 
            />
          </DetailGroup>
          <DetailGroup title="Status Information">
            <DetailField 
              label="Trạng thái" 
              value={<span className="text-blue-600 font-medium">Đã xử lý</span>} 
            />
            <DetailField 
              label="Người duyệt" 
              value="Hệ thống" 
            />
          </DetailGroup>
        </div>
      )}
    </ViewPopupDetail>
  </>
  )
}
