"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Star, MoreVertical, ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"
import { Badge } from "@/components/ui/Badge"
import { ProgressBar } from "@/components/ui/ProgressBar"

export interface TableData {
  id: string
  projectName: string
  projectDesc: string
  company: string
  status: "No SD created" | "On going" | "Going to expire" | "Expired but not complete..." | "Completed"
  remainingTime: number
  process: number
  startDate: string
  endDate: string
  serviceDelivery: number
  serviceOwner: string
  favorite?: boolean
}

interface DataTableProps {
  data: TableData[]
}

export function DataTable({ data }: DataTableProps) {
  const router = useRouter()

  const getStatusVariant = (status: TableData["status"]) => {
    switch (status) {
      case "No SD created": return "blue"
      case "On going": return "green"
      case "Going to expire": return "yellow"
      case "Expired but not complete...": return "red"
      case "Completed": return "green"
      default: return "default"
    }
  }

  return (
    <div className="flex flex-col w-full bg-white">
      <div className="w-full overflow-x-auto">
        <table className="w-full text-sm text-left">
        <thead className="text-xs text-gray-500 uppercase border-b border-gray-200 sticky top-0 bg-white z-10 shadow-[0_1px_0_0_#e5e7eb]">
          <tr>
            <th className="px-4 py-3 font-medium whitespace-nowrap min-w-[250px]">PROJECT / CONTRACT</th>
            <th className="px-4 py-3 font-medium whitespace-nowrap text-left">STATUS</th>
            <th className="px-4 py-3 font-medium whitespace-nowrap">REMAINING TIME</th>
            <th className="px-4 py-3 font-medium whitespace-nowrap">PROCESS</th>
            <th className="px-4 py-3 font-medium whitespace-nowrap">START DATE</th>
            <th className="px-4 py-3 font-medium whitespace-nowrap">END DATE</th>
            <th className="px-4 py-3 font-medium whitespace-nowrap">SERVICE DELIVERY</th>
            <th className="px-4 py-3 font-medium whitespace-nowrap">SERVICE OWNER</th>
            <th className="px-4 py-3 font-medium whitespace-nowrap"></th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr 
              key={row.id} 
              onClick={() => router.push(`/contract/${row.id}`)}
              className="border-b border-gray-100 hover:bg-gray-50 last:border-0 cursor-pointer transition-colors"
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-2" suppressHydrationWarning>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation()
                      // Toggle favorite logic would go here
                    }}
                    className="text-amber-400 hover:text-amber-500 flex-shrink-0"
                  >
                    <Star size={16} fill={row.favorite ? "currentColor" : "none"} />
                  </button>
                  <div className="flex flex-col" suppressHydrationWarning>
                    <span className="font-semibold text-gray-900 leading-snug">
                      {row.projectName} - {row.projectDesc}
                    </span>
                    <span className="text-xs text-gray-500">{row.company}</span>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-left">
                <Badge variant={getStatusVariant(row.status)}>{row.status}</Badge>
              </td>
              <td className="px-4 py-3 w-32">
                 <ProgressBar value={row.remainingTime} indicatorColor={row.remainingTime < 20 ? "bg-red-500" : "bg-green-500"} />
              </td>
              <td className="px-4 py-3 w-32">
                 <ProgressBar value={row.process} />
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-gray-700">{row.startDate}</td>
              <td className="px-4 py-3 whitespace-nowrap text-gray-700">{row.endDate}</td>
              <td className="px-4 py-3 text-gray-700">{row.serviceDelivery}</td>
              <td className="px-4 py-3 text-gray-900 font-medium whitespace-nowrap">{row.serviceOwner}</td>
              <td className="px-4 py-3 text-right">
                <button 
                  onClick={(e) => e.stopPropagation()}
                  className="text-gray-400 hover:text-gray-700 p-1 rounded-md hover:bg-gray-100"
                >
                  <MoreVertical size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
      
      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between px-4 py-3 border-t border-gray-200 bg-white sm:px-6 gap-3">
        <div className="hidden sm:block text-sm text-gray-500">
          Showing <span className="font-medium text-gray-900">1</span> to <span className="font-medium text-gray-900">20</span> of <span className="font-medium text-gray-900">1247</span> entries
        </div>
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto justify-center">
          <button className="flex items-center justify-center h-8 w-8 rounded-md border border-gray-300 text-gray-500 bg-white hover:bg-gray-50 disabled:opacity-50">
            <ChevronLeft size={16} />
          </button>
          
          <button className="flex items-center justify-center h-8 w-8 rounded-md bg-blue-50 text-blue-600 border border-blue-100 font-medium text-sm">
            1
          </button>
          <button className="flex items-center justify-center h-8 w-8 rounded-md hover:bg-gray-50 text-gray-600 text-sm">
            2
          </button>
          <button className="flex items-center justify-center h-8 w-8 rounded-md hover:bg-gray-50 text-gray-600 text-sm">
            3
          </button>
          <span className="flex items-center justify-center h-8 w-8 text-gray-400">
            <MoreHorizontal size={16} />
          </span>
          <button className="flex items-center justify-center h-8 w-8 rounded-md hover:bg-gray-50 text-gray-600 text-sm">
            63
          </button>
          
          <button className="flex items-center justify-center h-8 w-8 rounded-md border border-gray-300 text-gray-500 bg-white hover:bg-gray-50">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
