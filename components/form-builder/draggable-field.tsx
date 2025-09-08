"use client"

import type React from "react"
import { useDraggable } from "@dnd-kit/core"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface DraggableFieldProps {
  field: {
    type: string
    label: string
    icon: React.ReactNode
    description: string
    defaultConfig: any
  }
}

export function DraggableField({ field }: DraggableFieldProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `field-${field.type}`,
    data: {
      type: "field",
      fieldType: field.type,
      defaultConfig: field.defaultConfig,
    },
  })

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
        zIndex: isDragging ? 1000 : 1,
      }
    : undefined

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Card
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className={cn(
              "p-3 cursor-grab active:cursor-grabbing transition-all duration-200",
              "hover:shadow-md hover:border-blue-300 hover:bg-blue-50/50",
              "border border-gray-200 bg-white",
              isDragging && "shadow-lg border-blue-400 bg-blue-50",
            )}
          >
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 p-2 rounded-lg bg-gray-100 text-gray-600">{field.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm text-gray-900 truncate">{field.label}</span>
                  <Badge variant="secondary" className="text-xs">
                    {field.type}
                  </Badge>
                </div>
                <p className="text-xs text-gray-500 truncate mt-1">{field.description}</p>
              </div>
            </div>
          </Card>
        </TooltipTrigger>
        <TooltipContent side="right" className="max-w-xs">
          <div>
            <p className="font-medium">{field.label}</p>
            <p className="text-sm text-gray-600">{field.description}</p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
