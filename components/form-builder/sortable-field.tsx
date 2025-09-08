"use client"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

import type { FormField } from "../../types/form-builder"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { GripVertical, Trash2, Copy, Star, Upload, CreditCard, PenTool } from "lucide-react"
import { cn } from "@/lib/utils"

import type { JSX } from "react/jsx-runtime" // Import JSX to fix the undeclared variable error

interface SortableFieldProps {
  field: FormField
  index: number
  isSelected: boolean
  onSelect: () => void
  onUpdate: (updates: Partial<FormField>) => void
  onDelete: () => void
}

export function SortableField({ field, index, isSelected, onSelect, onUpdate, onDelete }: SortableFieldProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: field.id })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const widthClass = {
    "25": "w-1/4",
    "33": "w-1/3",
    "50": "w-1/2",
    "66": "w-2/3",
    "75": "w-3/4",
    "100": "w-full",
  }[field.styling?.width || "100"]

  const renderFieldPreview = () => {
    const commonProps = {
      disabled: true,
      className: "pointer-events-none",
    }

    switch (field.type) {
      case "text":
      case "email":
      case "phone":
      case "number":
        return (
          <div className="space-y-2">
            <Label className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </Label>
            {field.description && <p className="text-xs text-gray-500">{field.description}</p>}
            <Input
              placeholder={field.placeholder}
              type={field.type === "email" ? "email" : field.type === "number" ? "number" : "text"}
              {...commonProps}
            />
          </div>
        )

      case "textarea":
        return (
          <div className="space-y-2">
            <Label className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </Label>
            {field.description && <p className="text-xs text-gray-500">{field.description}</p>}
            <Textarea placeholder={field.placeholder} {...commonProps} />
          </div>
        )

      case "select":
        return (
          <div className="space-y-2">
            <Label className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </Label>
            {field.description && <p className="text-xs text-gray-500">{field.description}</p>}
            <Select {...commonProps}>
              <SelectTrigger>
                <SelectValue placeholder={field.placeholder} />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map((option, index) => (
                  <SelectItem key={index} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )

      case "checkbox":
        return (
          <div className="flex items-center space-x-2">
            <Checkbox {...commonProps} />
            <Label className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </Label>
          </div>
        )

      case "radio":
        return (
          <div className="space-y-3">
            <Label className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </Label>
            {field.description && <p className="text-xs text-gray-500">{field.description}</p>}
            <RadioGroup {...commonProps}>
              {field.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.value} />
                  <Label>{option.label}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        )

      case "date":
        return (
          <div className="space-y-2">
            <Label>{field.label}</Label>
            {field.description && <p className="text-xs text-gray-500">{field.description}</p>}
            <Calendar mode="single" className="rounded-md border" />
          </div>
        )

      case "time":
        return (
          <div className="space-y-2">
            <Label>{field.label}</Label>
            {field.description && <p className="text-xs text-gray-500">{field.description}</p>}
            <Input type="time" {...commonProps} />
          </div>
        )

      case "datetime":
        return (
          <div className="space-y-2">
            <Label className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </Label>
            {field.description && <p className="text-xs text-gray-500">{field.description}</p>}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Calendar mode="single" className="rounded-md border" />
              </div>
              {/*<div className="flex-1">*/}
              {/*  <Input type="time" placeholder="Select Time" {...commonProps} />*/}
              {/*</div>*/}
            </div>
          </div>
        )

      case "time-slots":
        return (
          <div className="space-y-3">
            <Label>{field.label}</Label>
            {field.description && <p className="text-xs text-gray-500">{field.description}</p>}
            <div className="grid grid-cols-3 gap-2">
              {field.options?.slice(0, 6).map((time, index) => (
                <Button key={index} variant="outline" size="sm" {...commonProps}>
                  {time.label}
                </Button>
              ))}
            </div>
          </div>
        )

      case "file":
        return (
          <div className="space-y-2">
            <Label>{field.label}</Label>
            {field.description && <p className="text-xs text-gray-500">{field.description}</p>}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">Click to upload or drag and drop</p>
            </div>
          </div>
        )

      case "payment":
        return (
          <div className="space-y-4">
            <Label className="flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              {field.label}
            </Label>
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Card Number" {...commonProps} />
              <Input placeholder="Cardholder Name" {...commonProps} />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <Input placeholder="MM" {...commonProps} />
              <Input placeholder="YY" {...commonProps} />
              <Input placeholder="CVC" {...commonProps} />
            </div>
          </div>
        )

      case "signature":
        return (
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <PenTool className="w-4 h-4" />
              {field.label}
            </Label>
            <div className="border border-gray-300 rounded-lg p-8 bg-gray-50 text-center">
              <p className="text-sm text-gray-500">Signature pad</p>
            </div>
          </div>
        )

      case "rating":
        return (
          <div className="space-y-2">
            <Label>{field.label}</Label>
            <div className="flex gap-1">
              {Array.from({ length: field.properties?.max || 5 }).map((_, i) => (
                <Star key={i} className="w-6 h-6 text-gray-300" />
              ))}
            </div>
          </div>
        )

      case "heading":
        const HeadingTag = (field.properties?.level || "h2") as keyof JSX.IntrinsicElements
        return (
          <HeadingTag className="text-lg font-semibold text-gray-900">
            {field.properties?.content || field.label}
          </HeadingTag>
        )

      case "paragraph":
        return (
          <div className="prose prose-sm max-w-none">
            <p
              className="text-gray-700"
              dangerouslySetInnerHTML={{ __html: field.properties?.content || "Add your text content here..." }}
            />
          </div>
        )

      case "divider":
        return <hr className="border-gray-300 my-4" />

      case "spacer":
        return (
          <div
            className="bg-gray-100 border border-dashed border-gray-300 rounded flex items-center justify-center"
            style={{ height: field.properties?.height || "20px" }}
          >
            <span className="text-xs text-gray-400">Spacer</span>
          </div>
        )

      default:
        return (
          <div className="p-4 bg-gray-100 rounded border border-dashed">
            <p className="text-sm text-gray-500">Unknown field type: {field.type}</p>
          </div>
        )
    }
  }

  return (
    <TooltipProvider>
      <div
        ref={setNodeRef}
        style={style}
        className={cn(
          "relative group transition-all duration-200",
          widthClass,
          isSelected && "ring-2 ring-purple-500 ring-offset-2", // Updated ring color
        )}
      >
        <Card
          className={cn(
            "relative overflow-hidden transition-all duration-200 cursor-pointer",
            isSelected
              ? "border-purple-500 bg-purple-50/30 shadow-md" // Updated border and background
              : "border-gray-200 hover:border-gray-300 hover:shadow-sm",
            isDragging && "shadow-lg border-purple-400", // Updated border
          )}
          onClick={onSelect}
        >
          {/* Field Header */}
          <div className="absolute top-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-b border-gray-100 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  {field.type}
                </Badge>
                <span className="text-xs text-gray-600">#{index + 1}</span>
                {field.required && (
                  <Badge variant="destructive" className="text-xs">
                    Required
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-1">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-6 w-6 p-0"
                      onClick={(e) => {
                        e.stopPropagation()
                        // Handle duplicate
                      }}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Duplicate field</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button size="sm" variant="ghost" className="h-6 w-6 p-0" {...attributes} {...listeners}>
                      <GripVertical className="h-3 w-3" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Drag to reorder</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-6 w-6 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={(e) => {
                        e.stopPropagation()
                        onDelete()
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Delete field</TooltipContent>
                </Tooltip>
              </div>
            </div>
          </div>

          {/* Field Content */}
          <div className="p-4 pt-6">{renderFieldPreview()}</div>

          {/* Selection Indicator */}
          {isSelected && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-3 h-3 bg-purple-500 rounded-full animate-pulse" />{" "}
              {/* Updated color */}
            </div>
          )}
        </Card>
      </div>
    </TooltipProvider>
  )
}
