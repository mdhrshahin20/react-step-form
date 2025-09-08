"use client"

import React from "react"

import { useState } from "react"
import type { FormConfig } from "../../types/form-builder"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft, ChevronRight, Check, Star, Upload, CreditCard, PenTool } from "lucide-react"
import { cn } from "@/lib/utils"

interface FormPreviewProps {
  config: FormConfig
}

export function FormPreview({ config }: FormPreviewProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  const currentStepData = config.steps[currentStep]
  const progress = ((currentStep + 1) / config.steps.length) * 100

  const updateFormData = (fieldId: string, value: any) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }))
    // Clear error when user starts typing
    if (errors[fieldId]) {
      setErrors((prev) => ({ ...prev, [fieldId]: "" }))
    }
  }

  const validateStep = () => {
    const newErrors: Record<string, string> = {}

    currentStepData.fields.forEach((field) => {
      if (field.required) {
        if (field.type === "datetime") {
          const datetimeValue = formData[field.id]
          if (!datetimeValue || !datetimeValue.date || !datetimeValue.time) {
            newErrors[field.id] = field.validation?.message || `${field.label} is required`
          }
        } else if (!formData[field.id]) {
          newErrors[field.id] = field.validation?.message || `${field.label} is required`
        }
      }

      // Additional validation based on field type
      if (formData[field.id]) {
        const value = formData[field.id]

        if (field.type === "email" && !/\S+@\S+\.\S+/.test(value)) {
          newErrors[field.id] = "Please enter a valid email address"
        }

        if (field.validation?.minLength && value.length < field.validation.minLength) {
          newErrors[field.id] = `Minimum ${field.validation.minLength} characters required`
        }

        if (field.validation?.maxLength && value.length > value.length) {
          newErrors[field.id] = `Maximum ${field.validation.maxLength} characters allowed`
        }
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep() && currentStep < config.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const submitForm = () => {
    if (validateStep()) {
      console.log("Form submitted:", formData)
      // Handle form submission
    }
  }

  const renderField = (field: any) => {
    const value = formData[field.id] || ""
    const error = errors[field.id]
    const hasError = !!error

    const fieldProps = {
      className: cn(hasError && "border-red-500 focus:border-red-500 focus:ring-red-500"),
    }

    const widthClass = {
      "25": "w-1/4",
      "33": "w-1/3",
      "50": "w-1/2",
      "66": "w-2/3",
      "75": "w-3/4",
      "100": "w-full",
    }[field.styling?.width || "100"]

    // Conditional rendering based on conditional logic
    if (field.conditional) {
      const targetFieldValue = formData[field.conditional.field]
      let shouldRender = true

      switch (field.conditional.operator) {
        case "equals":
          shouldRender = targetFieldValue === field.conditional.value
          break
        case "not_equals":
          shouldRender = targetFieldValue !== field.conditional.value
          break
        case "contains":
          shouldRender = String(targetFieldValue).includes(field.conditional.value)
          break
        case "greater_than":
          shouldRender = Number(targetFieldValue) > Number(field.conditional.value)
          break
        case "less_than":
          shouldRender = Number(targetFieldValue) < Number(field.conditional.value)
          break
        default:
          shouldRender = true
      }
      if (!shouldRender) return null
    }

    return (
      <div className={cn("mb-4", widthClass)} style={{ textAlign: field.styling?.alignment as any }}>
        {/* Apply custom background and text color if specified */}
        <div
          style={{
            backgroundColor: field.styling?.backgroundColor,
            color: field.styling?.color,
            borderRadius: field.styling?.borderRadius,
            padding: field.styling?.padding,
            margin: field.styling?.margin,
          }}
        >
          {(() => {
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
                    {field.description && <p className="text-sm text-gray-600">{field.description}</p>}
                    <Input
                      type={field.type === "email" ? "email" : field.type === "number" ? "number" : "text"}
                      placeholder={field.placeholder}
                      value={value}
                      onChange={(e) => updateFormData(field.id, e.target.value)}
                      {...fieldProps}
                    />
                    {hasError && <p className="text-sm text-red-600">{error}</p>}
                  </div>
                )

              case "textarea":
                return (
                  <div className="space-y-2">
                    <Label className="flex items-center gap-1">
                      {field.label}
                      {field.required && <span className="text-red-500">*</span>}
                    </Label>
                    {field.description && <p className="text-sm text-gray-600">{field.description}</p>}
                    <Textarea
                      placeholder={field.placeholder}
                      value={value}
                      onChange={(e) => updateFormData(field.id, e.target.value)}
                      {...fieldProps}
                    />
                    {hasError && <p className="text-sm text-red-600">{error}</p>}
                  </div>
                )

              case "select":
                return (
                  <div className="space-y-2">
                    <Label className="flex items-center gap-1">
                      {field.label}
                      {field.required && <span className="text-red-500">*</span>}
                    </Label>
                    {field.description && <p className="text-sm text-gray-600">{field.description}</p>}
                    <Select value={value} onValueChange={(val) => updateFormData(field.id, val)}>
                      <SelectTrigger {...fieldProps}>
                        <SelectValue placeholder={field.placeholder} />
                      </SelectTrigger>
                      <SelectContent>
                        {field.options?.map((option: any, index: number) => (
                          <SelectItem key={index} value={option.value} disabled={option.disabled}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {hasError && <p className="text-sm text-red-600">{error}</p>}
                  </div>
                )

              case "checkbox":
                return (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox checked={value} onCheckedChange={(checked) => updateFormData(field.id, checked)} />
                      <Label className="flex items-center gap-1">
                        {field.label}
                        {field.required && <span className="text-red-500">*</span>}
                      </Label>
                    </div>
                    {field.description && <p className="text-sm text-gray-600 ml-6">{field.description}</p>}
                    {hasError && <p className="text-sm text-red-600 ml-6">{error}</p>}
                  </div>
                )

              case "radio":
                return (
                  <div className="space-y-3">
                    <Label className="flex items-center gap-1">
                      {field.label}
                      {field.required && <span className="text-red-500">*</span>}
                    </Label>
                    {field.description && <p className="text-sm text-gray-600">{field.description}</p>}
                    <RadioGroup value={value} onValueChange={(val) => updateFormData(field.id, val)}>
                      {field.options?.map((option: any, index: number) => (
                        <div key={index} className="flex items-center space-x-2">
                          <RadioGroupItem value={option.value} disabled={option.disabled} />
                          <Label>{option.label}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                    {hasError && <p className="text-sm text-red-600">{error}</p>}
                  </div>
                )

              case "calendar":
                return (
                  <div className="space-y-2">
                    <Label>{field.label}</Label>
                    {field.description && <p className="text-sm text-gray-600">{field.description}</p>}
                    <Calendar
                      mode="single"
                      selected={value}
                      onSelect={(date) => updateFormData(field.id, date)}
                      className="rounded-md border"
                    />
                    {hasError && <p className="text-sm text-red-600">{error}</p>}
                  </div>
                )

              case "datetime":
                return (
                  <div className="space-y-2">
                    <Label className="flex items-center gap-1">
                      {field.label}
                      {field.required && <span className="text-red-500">*</span>}
                    </Label>
                    {field.description && <p className="text-sm text-gray-600">{field.description}</p>}
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-1">
                        <Calendar
                          mode="single"
                          selected={value?.date}
                          onSelect={(date) => updateFormData(field.id, { ...value, date })}
                          className="rounded-md border"
                        />
                      </div>
                      <div className="flex-1">
                        <Input
                          type="time"
                          placeholder="Select Time"
                          value={value?.time || ""}
                          onChange={(e) => updateFormData(field.id, { ...value, time: e.target.value })}
                          {...fieldProps}
                        />
                      </div>
                    </div>
                    {hasError && <p className="text-sm text-red-600">{error}</p>}
                  </div>
                )

              case "time-slots":
                return (
                  <div className="space-y-3">
                    <Label>{field.label}</Label>
                    {field.description && <p className="text-sm text-gray-600">{field.description}</p>}
                    <div className="grid grid-cols-3 gap-2">
                      {field.options?.map((time: any, index: number) => (
                        <Button
                          key={index}
                          variant={value === time.value ? "default" : "outline"}
                          size="sm"
                          onClick={() => updateFormData(field.id, time.value)}
                          disabled={time.disabled}
                          style={{
                            backgroundColor: value === time.value ? config.styling.primaryColor : undefined,
                          }}
                        >
                          {time.label}
                        </Button>
                      ))}
                    </div>
                    {hasError && <p className="text-sm text-red-600">{error}</p>}
                  </div>
                )

              case "file":
                return (
                  <div className="space-y-2">
                    <Label>{field.label}</Label>
                    {field.description && <p className="text-sm text-gray-600">{field.description}</p>}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                      <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                      <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {field.properties?.accept || "All files"} • Max {field.properties?.maxSize || "10MB"}
                      </p>
                    </div>
                    {hasError && <p className="text-sm text-red-600">{error}</p>}
                  </div>
                )

              case "payment":
                return (
                  <div className="space-y-4">
                    <Label className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      {field.label}
                    </Label>
                    {field.description && <p className="text-sm text-gray-600">{field.description}</p>}
                    <div className="grid grid-cols-2 gap-4">
                      <Input placeholder="Card Number" />
                      <Input placeholder="Cardholder Name" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <Input placeholder="MM" />
                      <Input placeholder="YY" />
                      <Input placeholder="CVC" />
                    </div>
                    {hasError && <p className="text-sm text-red-600">{error}</p>}
                  </div>
                )

              case "signature":
                return (
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <PenTool className="w-4 h-4" />
                      {field.label}
                    </Label>
                    {field.description && <p className="text-sm text-gray-600">{field.description}</p>}
                    <div className="border border-gray-300 rounded-lg p-8 bg-gray-50 text-center">
                      <PenTool className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                      <p className="text-sm text-gray-500">Sign here</p>
                    </div>
                    {hasError && <p className="text-sm text-red-600">{error}</p>}
                  </div>
                )

              case "rating":
                return (
                  <div className="space-y-2">
                    <Label>{field.label}</Label>
                    {field.description && <p className="text-sm text-gray-600">{field.description}</p>}
                    <div className="flex gap-1">
                      {Array.from({ length: field.properties?.max || 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "w-6 h-6 cursor-pointer transition-colors",
                            i < (value || 0) ? "text-yellow-400 fill-current" : "text-gray-300",
                          )}
                          onClick={() => updateFormData(field.id, i + 1)}
                        />
                      ))}
                    </div>
                    {hasError && <p className="text-sm text-red-600">{error}</p>}
                  </div>
                )

              case "heading":
                const HeadingTag = `h${field.styling?.size === "sm" ? 3 : field.styling?.size === "md" ? 2 : 1}` as any
                return (
                  <HeadingTag
                    className={cn(
                      "font-semibold text-gray-900",
                      field.styling?.size === "sm" && "text-lg",
                      field.styling?.size === "md" && "text-xl",
                      field.styling?.size === "lg" && "text-2xl",
                    )}
                    style={{
                      color: field.styling?.color,
                      textAlign: field.styling?.alignment as any,
                    }}
                  >
                    {field.properties?.content || field.label}
                  </HeadingTag>
                )

              case "paragraph":
                return (
                  <div
                    className="prose prose-sm max-w-none text-gray-700"
                    style={{
                      color: field.styling?.color,
                      textAlign: field.styling?.alignment as any,
                    }}
                  >
                    <p
                      dangerouslySetInnerHTML={{ __html: field.properties?.content || "Add your text content here..." }}
                    />
                  </div>
                )

              case "divider":
                return (
                  <div>
                    <hr className="border-gray-300 my-4" />
                  </div>
                )

              case "spacer":
                return <div style={{ height: field.properties?.height || "20px" }} />

              default:
                return null
            }
          })()}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-lg rounded-xl overflow-hidden">
        {" "}
        {/* Added rounded-xl and overflow-hidden */}
        <CardHeader className="text-center p-6 pb-4" style={{ backgroundColor: config.styling.backgroundColor }}>
          <CardTitle className="text-3xl font-bold mb-2" style={{ color: config.styling.primaryColor }}>
            {config.title}
          </CardTitle>
          {config.description && (
            <p className="text-gray-600" style={{ color: config.styling.textColor }}>
              {config.description}
            </p>
          )}

          {config.settings.showProgressBar && (
            <div className="mt-6">
              {config.settings.progressStyle === "line" && (
                <div className="space-y-2">
                  <div
                    className="flex justify-between text-sm text-gray-600"
                    style={{ color: config.styling.textColor }}
                  >
                    <span>
                      Step {currentStep + 1} of {config.steps.length}
                    </span>
                    <span>{Math.round(progress)}% Complete</span>
                  </div>
                  <Progress
                    value={progress}
                    className="h-2"
                    style={{
                      backgroundColor: config.styling.secondaryColor,
                      color: config.styling.primaryColor, // Progress fill color
                    }}
                  />
                </div>
              )}

              {config.settings.progressStyle === "steps" && (
                <div className="flex items-center justify-between">
                  {config.steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                      <div className="flex flex-col items-center">
                        <div
                          className="text-sm font-medium mb-2"
                          style={{
                            color: currentStep >= index ? config.styling.primaryColor : config.styling.textColor,
                          }}
                        >
                          {step.title}
                        </div>
                        <div className="flex items-center">
                          <div
                            className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium transition-all duration-300",
                              currentStep > index && "bg-green-500", // Completed step
                              currentStep === index && "bg-current", // Current step
                              currentStep < index && "bg-gray-300", // Future step
                            )}
                            style={{
                              backgroundColor:
                                currentStep > index
                                  ? "#22C55E" // Tailwind green-500
                                  : currentStep === index
                                    ? config.styling.primaryColor
                                    : config.styling.secondaryColor,
                              color: currentStep < index ? config.styling.textColor : "#FFFFFF", // Text color for step number
                            }}
                          >
                            {currentStep > index ? <Check className="w-4 h-4" /> : index + 1}
                          </div>
                        </div>
                      </div>
                      {index < config.steps.length - 1 && (
                        <div
                          className={cn(
                            "flex-1 h-0.5 mx-2 transition-all duration-300",
                            currentStep > index ? "bg-green-500" : "bg-gray-300",
                          )}
                          style={{
                            backgroundColor: currentStep > index ? "#22C55E" : config.styling.secondaryColor,
                          }}
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          )}
        </CardHeader>
        <CardContent
          className="p-6 space-y-8"
          style={{ backgroundColor: config.styling.backgroundColor, color: config.styling.textColor }}
        >
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-2" style={{ color: config.styling.primaryColor }}>
              {currentStepData.title}
            </h2>
            {currentStepData.subtitle && (
              <p className="text-lg text-gray-600 mb-2" style={{ color: config.styling.textColor }}>
                {currentStepData.subtitle}
              </p>
            )}
            {currentStepData.description && (
              <p className="text-gray-600 mb-6" style={{ color: config.styling.textColor }}>
                {currentStepData.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {" "}
            {/* Added grid for field layout */}
            {currentStepData.fields.map((field) => (
              <React.Fragment key={field.id}>{renderField(field)}</React.Fragment>
            ))}
          </div>

          <div className="flex justify-between pt-8 border-t" style={{ borderColor: config.styling.secondaryColor }}>
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 0 || !config.settings.allowBackNavigation}
              className="flex items-center gap-2 bg-transparent"
              style={{ borderColor: config.styling.primaryColor, color: config.styling.primaryColor }}
            >
              <ChevronLeft className="w-4 h-4" />
              {config.settings.backButtonText || "Back"}
            </Button>

            {currentStep === config.steps.length - 1 ? (
              <Button
                onClick={submitForm}
                className="flex items-center gap-2"
                style={{ backgroundColor: config.styling.primaryColor, color: "#FFFFFF" }}
              >
                <Check className="w-4 h-4" />
                {config.settings.submitButtonText || "Submit"}
              </Button>
            ) : (
              <Button
                onClick={nextStep}
                className="flex items-center gap-2"
                style={{ backgroundColor: config.styling.primaryColor, color: "#FFFFFF" }}
              >
                {config.settings.nextButtonText || "Next"}
                <ChevronRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
