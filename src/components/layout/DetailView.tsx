"use client"

import * as React from "react"
import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, ChevronRight, Pencil, Menu, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface TwoColumnDetailProps {
  leftContent: React.ReactNode
  rightContent: React.ReactNode
}

export function TwoColumnDetailView({ leftContent, rightContent }: TwoColumnDetailProps) {
  return (
    <div className="flex flex-col md:flex-row h-full w-full bg-white overflow-hidden">
      {/* Left Sidebar - Independent scroll */}
      <div className="w-full md:w-[400px] lg:w-[450px] flex-shrink-0 border-r border-gray-200 bg-white overflow-y-auto flex flex-col shadow-[1px_0_10px_rgba(0,0,0,0.02)] z-10">
        {leftContent}
      </div>

      {/* Right Main Content - Independent scroll */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#f8fafc] overflow-hidden">
        {rightContent}
      </div>
    </div>
  )
}

/* =====================================================================
   HELPER COMPONENTS FOR LEFT PANEL (REUSABLE)
   ===================================================================== */

export function DetailLeftHeader({
  title,
  backUrl = "/",
  onEdit,
  onDelete,
  children
}: {
  title: string
  backUrl?: string
  onEdit?: () => void
  onDelete?: () => void
  children?: React.ReactNode
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="px-6 py-5 border-b border-gray-100">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-3">
          <Link href={backUrl} className="mt-1 p-1 hover:bg-gray-100 rounded-md text-gray-500 transition-colors flex-shrink-0">
            <ArrowLeft size={18} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900 leading-tight">
            {title}
          </h1>
        </div>
        
        {/* Hamburger Dropdown Menu */}
        <div className="relative" ref={menuRef}>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors flex-shrink-0"
            title="More actions"
          >
            <Menu size={20} />
          </button>
          
          {isMenuOpen && (
            <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
              {onEdit && (
                <button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    onEdit();
                  }}
                  className="flex items-center gap-3 w-full text-left px-4 py-2 text-[13px] text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Pencil size={16} className="text-gray-400" />
                  Edit
                </button>
              )}
              
              {onDelete && (
                <button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    onDelete();
                  }}
                  className="flex items-center gap-3 w-full text-left px-4 py-2 text-[13px] text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100 mt-1 pt-2"
                >
                  <Trash2 size={16} className="text-red-500" />
                  Delete
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="pl-9 space-y-2 text-[13px]">
        {children}
      </div>
    </div>
  )
}

export function DetailGroup({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="px-6 py-5 border-b border-gray-100 last:border-b-0">
      <h2 className="text-[15px] font-semibold text-gray-900 mb-4">{title}</h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-5">
        {children}
      </div>
    </div>
  )
}

export function DetailField({ label, value, colSpan = 1 }: { label: string, value: React.ReactNode, colSpan?: 1 | 2 }) {
  return (
    <div className={cn("flex flex-col gap-1", colSpan === 2 && "col-span-2")}>
      <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{label}</span>
      <div className="text-[14px] text-gray-900">{value || "—"}</div>
    </div>
  )
}

/* =====================================================================
   HELPER COMPONENTS FOR RIGHT PANEL (REUSABLE)
   ===================================================================== */

export function DetailRightTabs({
  tabs,
  activeTab,
  onTabChange,
  onAdd
}: {
  tabs: { id: string, label: string, count?: number }[]
  activeTab: string
  onTabChange: (id: string) => void
  onAdd?: () => void
}) {
  return (
    <div className="px-6 pt-4 bg-white border-b border-gray-200 flex-shrink-0 sticky top-0 z-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  "pb-3 text-[13px] font-bold uppercase tracking-wide transition-colors relative whitespace-nowrap",
                  isActive 
                    ? "text-blue-600" 
                    : "text-gray-500 hover:text-gray-700"
                )}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span className="ml-1 opacity-80">({tab.count})</span>
                )}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-full" />
                )}
              </button>
            )
          })}
        </div>
        
        {onAdd && (
          <button 
            onClick={onAdd}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1A56DB] text-white text-[13px] font-medium rounded-md hover:bg-[#1E429F] transition-colors mb-2 shadow-sm flex-shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
            Add
          </button>
        )}
      </div>
    </div>
  )
}
