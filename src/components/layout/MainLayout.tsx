import * as React from "react"
import { Sidebar } from "./Sidebar"
import { Header } from "./Header"

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 font-sans">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 flex flex-col min-h-0 overflow-hidden bg-gray-50 p-4">
          {children}
        </main>
      </div>
    </div>
  )
}
