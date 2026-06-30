import * as React from "react"
import { Card, CardContent } from "@/components/ui/Card"

interface StatCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
}

export function StatCard({ title, value, icon }: StatCardProps) {
  return (
    <Card className="flex-1 h-full shadow-sm hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-4 flex items-center gap-3 h-full">
        <div className="flex-shrink-0">
          {icon}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-[13px] font-medium text-gray-500 leading-tight line-clamp-2">{title}</p>
          <p className="text-2xl font-bold text-gray-900 leading-none mt-1">{value}</p>
        </div>
      </CardContent>
    </Card>
  )
}
