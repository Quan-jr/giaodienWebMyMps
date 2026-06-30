"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { LayoutDashboard, FileText, Users, User, Settings, ChevronDown, ChevronLeft, Menu } from "lucide-react"

export function Sidebar() {
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <aside className={cn(
      "hidden md:flex flex-col border-r border-gray-200 bg-white transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Top logo & Company dropdown */}
      <div className="flex h-16 items-center justify-between border-b border-gray-200 px-4">
        {!collapsed && (
          <div className="flex w-full items-center justify-between rounded-md border border-gray-200 px-3 py-2 cursor-pointer hover:bg-gray-50">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-blue-100 text-blue-600">
                <span className="text-xs font-bold">O</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-semibold text-gray-500 uppercase leading-none">COMPANY</span>
                <span className="text-xs font-semibold text-gray-900 leading-tight">TRC Solutions JSC</span>
              </div>
            </div>
            <ChevronDown className="h-4 w-4 text-gray-500" />
          </div>
        )}
        {collapsed && (
          <div className="mx-auto flex h-8 w-8 items-center justify-center rounded bg-blue-100 text-blue-600">
             <span className="text-sm font-bold">O</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-2">
          <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" collapsed={collapsed} />
          
          <div className="pt-2 pb-1">
             <div className="flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-900 rounded-md hover:bg-gray-100 cursor-pointer">
                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-blue-600" />
                  {!collapsed && <span>Service Contract</span>}
                </div>
                {!collapsed && <ChevronDown size={16} />}
             </div>
             {!collapsed && (
                <div className="mt-1 space-y-1">
                   <Link href="#" className="block px-10 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-md">
                      All Contracts
                   </Link>
                   <Link href="#" className="block px-10 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-md">
                      Report
                   </Link>
                </div>
             )}
          </div>
          
          <NavItem icon={<Users size={18} />} label="Customer" collapsed={collapsed} />
          <NavItem icon={<User size={18} />} label="User" collapsed={collapsed} />
          <NavItem icon={<Settings size={18} />} label="Settings" collapsed={collapsed} />
        </nav>
      </div>

      {/* Bottom collapse button */}
      <div className="border-t border-gray-200 p-4">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
        >
          {collapsed ? <Menu size={18} className="mx-auto" /> : <><ChevronLeft size={18} /> Collapse</>}
        </button>
      </div>
    </aside>
  )
}

function NavItem({ icon, label, collapsed, active }: { icon: React.ReactNode; label: string; collapsed: boolean; active?: boolean }) {
  return (
    <Link 
      href="#" 
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        active ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-100 hover:text-gray-900",
        collapsed && "justify-center px-0"
      )}
      title={collapsed ? label : undefined}
    >
      <span className={cn("text-gray-500", active && "text-blue-700")}>{icon}</span>
      {!collapsed && <span>{label}</span>}
    </Link>
  )
}
