import * as React from "react"
import { Search, Bell, HelpCircle, Menu } from "lucide-react"
import { Input } from "@/components/ui/Input"
import { Avatar } from "@/components/ui/Avatar"

export function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6">
      <div className="flex items-center gap-4 flex-1">
         <div className="flex items-center gap-2">
            <Menu className="h-5 w-5 text-gray-500 md:hidden" />
            <div className="flex items-center gap-2 text-orange-500 font-bold text-xl">
               <span className="text-2xl">✸</span>
               <span>TRC 25al</span>
            </div>
         </div>
         
         <div className="hidden md:flex ml-8 max-w-2xl w-full relative">
            <Input 
               icon={<span className="text-gray-400"><Search size={18} /></span>}
               placeholder="Search service contract, project, customer..." 
               className="w-full bg-gray-50 border-transparent focus:bg-white focus:border-gray-300 rounded-lg h-9 text-sm"
            />
            <div className="absolute right-2 top-1.5 flex items-center gap-1">
               <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border border-gray-200 bg-gray-50 px-1.5 font-mono text-[10px] font-medium text-gray-500">
                  <span className="text-xs">⌘</span>K
               </kbd>
            </div>
         </div>
      </div>
      
      <div className="flex items-center gap-6">
         <div className="flex items-center gap-4 text-gray-500">
            <div className="relative cursor-pointer hover:text-gray-700">
               <Bell size={20} />
               <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white border border-gray-200 text-[10px] font-bold text-gray-600">
                  5
               </span>
            </div>
            <span className="cursor-pointer hover:text-gray-700">
               <HelpCircle size={20} />
            </span>
         </div>
         
         <div className="flex items-center gap-3 cursor-pointer">
            <Avatar fallback="DH" className="bg-blue-600" />
            <div className="hidden flex-col md:flex">
               <span className="text-sm font-semibold text-gray-900 leading-none">Đỗ Hoàn</span>
               <span className="text-xs text-gray-500">Service Owner</span>
            </div>
         </div>
      </div>
    </header>
  )
}
