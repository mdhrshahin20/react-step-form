"use client"
import { useDroppable } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import type { FormField, FormStep } from "../../types/form-builder"
import { SortableField } from "./sortable-field"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Layers } from "lucide-react"
import { cn } from "@/lib/utils"

interface DroppableCanvasProps {
  step: FormStep
  onFieldSelect: (field: FormField) => void
  selectedFieldId?: string
  onFieldUpdate: (fieldId: string, updates: Partial<FormField>) => void
  onFieldDelete: (fieldId: string) => void
}

export function DroppableCanvas({
  step,
  onFieldSelect,
  selectedFieldId,
  onFieldUpdate,
  onFieldDelete,
}: DroppableCanvasProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: `step-${step.id}`,
    data: {
      type: "step",
      stepId: step.id,
    },
  })

  const safeFields = (step.fields || []).filter(Boolean)

  return (
    <div className="space-y-4">
      {/* Step Header */}
      <Card className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-100 text-purple-600">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{step.title}</h3>
              {step.subtitle && <p className="text-sm text-gray-600">{step.subtitle}</p>}
            </div>
          </div>
          <Badge variant="secondary" className="bg-purple-100 text-purple-700">
            {safeFields.length} field{safeFields.length !== 1 ? "s" : ""}
          </Badge>
        </div>
        {step.description && <p className="text-sm text-gray-600 mt-2">{step.description}</p>}
      </Card>

      {/* Drop Zone */}
      <Card
        ref={setNodeRef}
        className={cn(
          "transition-all duration-200 border-2 border-dashed",
          isOver ? "border-purple-400 bg-purple-50/50 shadow-lg" : "border-gray-300 hover:border-gray-400",
          safeFields.length === 0
            ? "min-h-[200px] flex items-center justify-center" // Smaller min-height for empty state
            : "min-h-[500px]", // Original min-height for non-empty state
        )}
      >
        {safeFields.length === 0 ? (
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Start building your form</h3>
            <p className="text-gray-500 mb-4 max-w-sm mx-auto">
              Drag fields from the library on the left to build your form step
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
              <span>Drop zone active</span>
            </div>
          </div>
        ) : (
          <div className="p-6">
            <SortableContext items={safeFields.map((f) => f.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-4">
                {safeFields.map((field, index) => (
                  <SortableField
                    key={field.id}
                    field={field}
                    index={index}
                    isSelected={selectedFieldId === field.id}
                    onSelect={() => onFieldSelect(field)}
                    onUpdate={(updates) => onFieldUpdate(field.id, updates)}
                    onDelete={() => onFieldDelete(field.id)}
                  />
                ))}
              </div>
            </SortableContext>
          </div>
        )}
      </Card>
    </div>
  )
}
