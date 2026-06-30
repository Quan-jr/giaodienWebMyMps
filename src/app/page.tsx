"use client"

import * as React from "react"
import { useState } from "react"
import { ContractSideForm } from "@/components/forms/ContractSideForm"
import { 
  Search, 
  SlidersHorizontal,
  Grip,
  ListFilter,
  Calendar, 
  ChevronDown,
  ChevronRight,
  List, 
  LayoutGrid,
  Plus, 
  MoreVertical,
  Star,
  FileText, 
  RefreshCcw, 
  Folder, 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle 
} from "lucide-react"
import { StatCard } from "@/components/data-display/StatCard"
import { DataTable, TableData } from "@/components/data-display/DataTable"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"

import { MOCK_DATA } from "@/lib/mockData"

export default function ReportPage() {
  const [isAddPanelOpen, setIsAddPanelOpen] = useState(false)

  return (
    <div className="flex flex-col gap-4 w-full max-w-full h-full overflow-hidden">
      {/* Page Header */}
      <div className="flex-shrink-0 space-y-2">
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-gray-500 gap-1.5 font-medium">
          <a href="#" className="hover:text-[#1A56DB] transition-colors">Home</a>
          <ChevronRight size={14} className="text-gray-400" />
          <a href="#" className="hover:text-[#1A56DB] transition-colors">Contracts</a>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="text-gray-900">Service Contract Report</span>
        </nav>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Service Contract Report</h1>
          <p className="text-xs text-gray-500 mt-1">Overview and tracking of all service contracts</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 flex-shrink-0">
        <StatCard 
          title="Total contracts" 
          value="1247" 
          icon={<div className="h-10 w-10 bg-blue-100 text-blue-500 rounded flex items-center justify-center"><FileText size={20} /></div>} 
        />
        <StatCard 
          title="On going" 
          value="118" 
          icon={<div className="h-10 w-10 bg-green-100 text-green-500 rounded flex items-center justify-center"><RefreshCcw size={20} /></div>} 
        />
        <StatCard 
          title="No SD created" 
          value="6" 
          icon={<div className="h-10 w-10 bg-cyan-100 text-cyan-500 rounded flex items-center justify-center"><Folder size={20} /></div>} 
        />
        <StatCard 
          title="Going to expire" 
          value="32" 
          icon={<div className="h-10 w-10 bg-amber-100 text-amber-500 rounded flex items-center justify-center"><AlertTriangle size={20} /></div>} 
        />
        <StatCard 
          title="Expired but not completed" 
          value="59" 
          icon={<div className="h-10 w-10 bg-red-100 text-red-500 rounded flex items-center justify-center"><ShieldAlert size={20} /></div>} 
        />
        <StatCard 
          title="Completed" 
          value="650" 
          icon={<div className="h-10 w-10 bg-emerald-100 text-emerald-500 rounded flex items-center justify-center"><CheckCircle size={20} /></div>} 
        />
      </div>

      {/* Toolbar */}
      <div className="flex flex-row flex-wrap gap-4 items-center justify-between pb-4 flex-shrink-0 w-full">
        
        {/* Left Group */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-2 w-full 2xl:w-auto">
          <Input 
            icon={<Search size={16} className="text-gray-500" />}
            placeholder="Search contract or project..." 
            className="w-full lg:w-[360px] flex-shrink-0 bg-gray-100/80 hover:bg-gray-100 border-transparent shadow-none focus:bg-white text-[13px] h-9 transition-colors"
          />
          <div className="flex flex-row flex-wrap lg:flex-nowrap items-center gap-2 w-full lg:w-auto mt-1 lg:mt-0">
            <Button variant="outline" className="gap-2 text-gray-700 h-9 px-3 text-[13px] border-gray-300 shadow-sm hover:bg-gray-50 flex-shrink-0">
              <SlidersHorizontal size={14} className="text-gray-500" /> Filter
            </Button>
            <Button variant="outline" className="gap-2 text-gray-700 h-9 px-3 text-[13px] border-gray-300 shadow-sm hover:bg-gray-50 flex-shrink-0">
              <Grip size={14} className="text-gray-500" /> Group
            </Button>
            <Button variant="outline" className="gap-2 text-gray-700 h-9 px-3 text-[13px] border-gray-300 shadow-sm hover:bg-gray-50 justify-between flex-shrink-0">
              <div className="flex items-center gap-2">
                <ListFilter size={14} className="text-gray-500" />
                <span>Sort: Start date</span>
              </div>
              <ChevronDown size={14} className="text-gray-400" />
            </Button>
          </div>
        </div>

        {/* Right Group */}
        <div className="flex flex-row flex-wrap lg:flex-nowrap items-center gap-2 w-full 2xl:w-auto">
          <Button variant="outline" className="gap-2 text-gray-700 h-9 px-3 text-[13px] border-gray-300 shadow-sm hover:bg-gray-50 flex-shrink-0">
            <Calendar size={14} className="text-gray-500" />
            Jun 1, 2024 – May 31, 2026
            <ChevronDown size={14} className="text-gray-400 ml-1" />
          </Button>
          
          {/* View Toggle */}
          <div className="flex items-center p-0.5 bg-gray-100 rounded-md border border-gray-300 h-9 shadow-sm flex-shrink-0">
            <button className="flex h-full items-center justify-center px-2.5 bg-white rounded shadow-sm text-blue-600">
              <List size={14} />
            </button>
            <button className="flex h-full items-center justify-center px-2.5 text-gray-500 hover:text-gray-700 hover:bg-gray-200/50 rounded transition-colors">
              <LayoutGrid size={14} />
            </button>
          </div>

          {/* Split Add Button */}
          <div className="flex items-center h-9 shadow-sm rounded-md flex-shrink-0">
            <Button 
              onClick={() => setIsAddPanelOpen(true)}
              className="bg-[#1A56DB] hover:bg-[#1E429F] text-white gap-2 px-4 h-full rounded-r-none text-[13px] font-medium border-r border-[#3f73eb]/60"
            >
              <Plus size={16} /> Add
            </Button>
            <Button className="bg-[#1A56DB] hover:bg-[#1E429F] text-white px-2 h-full rounded-l-none border-l border-[#3f73eb]/60">
              <ChevronDown size={16} />
            </Button>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="flex-1 min-h-0 overflow-auto border-t border-gray-200">
        <DataTable data={MOCK_DATA} />
      </div>

      {/* Add Request Form Panel */}
      <ContractSideForm 
        isOpen={isAddPanelOpen} 
        onClose={() => setIsAddPanelOpen(false)} 
      />
    </div>
  )
}
