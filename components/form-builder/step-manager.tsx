"use client"

import { useState } from "react"
import type { FormStep } from "../../types/form-builder"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, Trash2, Edit, Eye, ChevronUp, ChevronDown, Layers } from "lucide-react"
import { cn } from "@/lib/utils"

interface StepManagerProps {
  steps: FormStep[]
  currentStepId: string
  onStepSelect: (stepId: string) => void
  onStepAdd: () => void
  onStepDelete: (stepId: string) => void
  onStepUpdate: (stepId: string, updates: Partial<FormStep>) => void
  onStepDuplicate: (stepId: string) => void
  onStepReorder: (fromIndex: number, toIndex: number) => void
}

export function StepManager({
  steps,
  currentStepId,
  onStepSelect,
  onStepAdd,
  onStepDelete,
  onStepUpdate,
  onStepDuplicate,
  onStepReorder,
}: StepManagerProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newStepData, setNewStepData] = useState({
    title: "",
    subtitle: "",
    description: "",
  })

  const currentStepIndex = steps.findIndex((step) => step.id === currentStepId)

  const handleAddStep = () => {
    onStepAdd()
    setIsAddDialogOpen(false)
    setNewStepData({ title: "", subtitle: "", description: "" })
  }

  const handleStepReorder = (direction: "up" | "down", index: number) => {
    const newIndex = direction === "up" ? index - 1 : index + 1
    if (newIndex >= 0 && newIndex < steps.length) {
      onStepReorder(index, newIndex)
    }
  }

  return (
    <Card className="h-full flex flex-col border-none shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-purple-100 text-purple-600">
            {" "}
            {/* Updated color */}
            <Layers className="w-4 h-4" />
          </div>
          Form Steps
        </CardTitle>
        <Badge variant="secondary" className="ml-auto">
          {steps.length} step{steps.length !== 1 ? "s" : ""}
        </Badge>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto space-y-2 p-3">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={cn(
              "relative group p-3 rounded-lg border transition-all duration-200 cursor-pointer",
              currentStepId === step.id
                ? "border-purple-500 bg-purple-50/30 shadow-md" // Updated color
                : "border-gray-200 hover:border-gray-300 hover:shadow-sm",
            )}
            onClick={() => onStepSelect(step.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">#{index + 1}</span>
                <span className="font-medium text-sm text-gray-900 truncate">{step.title}</span>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    onStepDuplicate(step.id)
                  }}
                >
                  <Eye className="h-3 w-3" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    // This would ideally open a modal or inline form to edit step properties
                    console.log("Edit step:", step.id)
                    // For now, we'll just log. Full editing can be added later if requested.
                  }}
                >
                  <Edit className="h-3 w-3" />
                </Button>
                {steps.length > 1 && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-6 w-6 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={(e) => {
                      e.stopPropagation()
                      onStepDelete(step.id)
                    }}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                )}
              </div>
            </div>
            {step.subtitle && <p className="text-xs text-gray-500 mt-1 truncate">{step.subtitle}</p>}
            {currentStepId === step.id && (
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-2 right-2 w-3 h-3 bg-purple-500 rounded-full animate-pulse" />{" "}
                {/* Updated color */}
              </div>
            )}
          </div>
        ))}

        {/* Add Step Button */}
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              <Plus className="h-4 w-4 mr-2" />
              Add New Step
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Step</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Step Title</Label>
                <Input
                  value={newStepData.title}
                  onChange={(e) => setNewStepData((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g., Personal Information"
                />
              </div>
              <div>
                <Label>Subtitle (Optional)</Label>
                <Input
                  value={newStepData.subtitle}
                  onChange={(e) => setNewStepData((prev) => ({ ...prev, subtitle: e.target.value }))}
                  placeholder="e.g., Tell us about yourself"
                />
              </div>
              <div>
                <Label>Description (Optional)</Label>
                <Textarea
                  value={newStepData.description}
                  onChange={(e) => setNewStepData((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Additional instructions for this step"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddStep} disabled={!newStepData.title}>
                  Add Step
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>

      {/* Reorder Buttons at the bottom of the panel */}
      <div className="p-3 border-t flex justify-center gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleStepReorder("up", currentStepIndex)}
          disabled={currentStepIndex <= 0}
        >
          <ChevronUp className="h-4 w-4" />
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleStepReorder("down", currentStepIndex)}
          disabled={currentStepIndex >= steps.length - 1}
        >
          <ChevronDown className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  )
}
