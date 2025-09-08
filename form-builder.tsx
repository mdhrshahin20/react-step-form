"use client"

import type React from "react"
import { useState, useCallback } from "react"
import { DndContext, type DragEndEvent, type DragOverEvent, closestCenter } from "@dnd-kit/core"
import { arrayMove } from "@dnd-kit/sortable"

import type { FormConfig, FormStep, FormField } from "./types/form-builder"
import { FieldLibraryPanel } from "./components/form-builder/field-library-panel"
import { DroppableCanvas } from "./components/form-builder/droppable-canvas"
import { PropertyPanel } from "./components/form-builder/property-panel"
import { StepManager } from "./components/form-builder/step-manager"
import { FormPreview } from "./components/form-builder/form-preview"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Eye,
  Settings,
  Save,
  Download,
  Upload,
  Palette,
  Layout,
  Zap,
  Code,
  Smartphone,
  Monitor,
  Tablet,
} from "lucide-react"
import { fieldCategories } from "./components/form-builder/field-library"

const treatments = ["Implantology", "Typhoid Fever", "General Consultation", "Dental Cleaning", "Root Canal"]
const doctors = ["Dr. David Martin, MMBS", "Dr. Sarah Johnson, MD", "Dr. Michael Brown, DDS"]
const timeSlots = [
  "10.00am",
  "11.00am",
  "11.30am",
  "12.00am",
  "12.30am",
  "1.00am",
  "1.30am",
  "2.00am",
  "2.30am",
  "3.00am",
  "3.30am",
  "4.00am",
  "4.30am",
  "5.00am",
]

const initialConfig: FormConfig = {
  id: "appointment-form",
  title: "Book Appointment",
  description: "Schedule your appointment with our medical professionals",
  steps: [
    {
      id: "step-1",
      title: "Services",
      subtitle: "Select your preferred service",
      description: "Choose the service you need and your preferred doctor",
      fields: [
        {
          id: "treatment",
          type: "select",
          label: "Treatment",
          placeholder: "Select Treatment",
          required: true,
          options: treatments.map((t) => ({ label: t, value: t })),
          styling: { width: "100" },
        },
        {
          id: "doctor",
          type: "select",
          label: "Doctor",
          placeholder: "Dr. David Martin, MMBS",
          required: true,
          options: doctors.map((d) => ({ label: d, value: d })),
          styling: { width: "100" },
        },
        {
          id: "privacy_policy",
          type: "checkbox",
          label: "By Submitting This Form Are Agreeing To Our Privacy Policy",
          required: false,
          styling: { width: "100" },
        },
      ],
    },
    {
      id: "step-2",
      title: "Date & Time",
      subtitle: "Select your appointment date and time",
      description: "Below you can find a list of available time slots. Click on a time to proceed with booking.",
      fields: [
        {
          id: "appointment_datetime",
          type: "datetime",
          label: "Appointment Date & Time",
          required: true,
          styling: { width: "100" },
        },
        {
          id: "time_slots",
          type: "time-slots",
          label: "Available Time Slots",
          required: true,
          options: timeSlots.map((t) => ({ label: t, value: t })),
          styling: { width: "100" },
        },
      ],
    },
    {
      id: "step-3",
      title: "Details",
      subtitle: "Patient Information",
      description: "Please provide your details in the form below to proceed with booking.",
      fields: [
        {
          id: "full_name",
          type: "text",
          label: "Full Name",
          placeholder: "Type Your Name",
          required: true,
          styling: { width: "100" },
        },
        {
          id: "phone_no",
          type: "phone",
          label: "Phone No",
          placeholder: "Phone Number",
          required: true,
          styling: { width: "50" },
        },
        {
          id: "email",
          type: "email",
          label: "Email",
          placeholder: "Email",
          required: true,
          styling: { width: "50" },
        },
        {
          id: "note",
          type: "textarea",
          label: "Note",
          placeholder: "Say Something...",
          required: false,
          styling: { width: "100" },
        },
      ],
    },
    {
      id: "step-4",
      title: "Payment",
      subtitle: "Confirm your booking and select payment method",
      description: "",
      fields: [
        {
          id: "clinic_info_display",
          type: "paragraph",
          label: "Clinic Info",
          properties: { content: `Clinic: Johnson Charles<br/>East 42nd Street Market Place<br/>New York, 10017` },
          styling: { width: "50" },
        },
        {
          id: "doctor_info_display",
          type: "paragraph",
          label: "Doctor Info",
          properties: { content: `Doctor: Dr. David Martin, MMBS` },
          styling: { width: "50" },
        },
        {
          id: "treatment_summary_display",
          type: "paragraph",
          label: "Treatment",
          properties: { content: `Treatment: Implantology` },
          styling: { width: "33" },
        },
        {
          id: "datetime_summary_display",
          type: "paragraph",
          label: "Date & Time",
          properties: { content: `Date & Time: 02.00pm 16 April,` },
          styling: { width: "33" },
        },
        {
          id: "price_summary_display",
          type: "paragraph",
          label: "Price",
          properties: { content: `Price: $45.50` },
          styling: { width: "33" },
        },
        {
          id: "payment_method",
          type: "radio",
          label: "Payment Method",
          required: true,
          options: [
            { label: "stripe", value: "stripe" },
            { label: "PayPal", value: "paypal" },
            { label: "Offline", value: "offline" },
          ],
          styling: { width: "100" },
        },
        {
          id: "card_number",
          type: "text",
          label: "Card Number*",
          placeholder: "XXXX-467-834-02",
          required: true,
          styling: { width: "50" },
          conditional: { field: "payment_method", operator: "equals", value: "stripe" },
        },
        {
          id: "card_holder",
          type: "text",
          label: "Cardholder*",
          placeholder: "Enter Your Name",
          required: true,
          styling: { width: "50" },
          conditional: { field: "payment_method", operator: "equals", value: "stripe" },
        },
        {
          id: "expiry_month",
          type: "select",
          label: "Expiry Date*",
          placeholder: "Month",
          required: true,
          options: Array.from({ length: 12 }, (_, i) => ({
            label: String(i + 1).padStart(2, "0"),
            value: String(i + 1).padStart(2, "0"),
          })),
          styling: { width: "33" },
          conditional: { field: "payment_method", operator: "equals", value: "stripe" },
        },
        {
          id: "expiry_year",
          type: "select",
          label: "&nbsp;", // Label for alignment
          placeholder: "Year",
          required: true,
          options: Array.from({ length: 10 }, (_, i) => ({ label: String(2024 + i), value: String(2024 + i) })),
          styling: { width: "33" },
          conditional: { field: "payment_method", operator: "equals", value: "stripe" },
        },
        {
          id: "cvc",
          type: "text",
          label: "CVC",
          placeholder: "XXXX",
          required: true,
          styling: { width: "33" },
          conditional: { field: "payment_method", operator: "equals", value: "stripe" },
        },
        {
          id: "save_details",
          type: "checkbox",
          label: "Save My Details For Future Purchase",
          required: false,
          styling: { width: "100" },
          conditional: { field: "payment_method", operator: "equals", value: "stripe" },
        },
        {
          id: "subtotal_amount",
          type: "paragraph",
          label: "Subtotal (1 Visitor)",
          properties: { content: "Subtotal (1 Visitor): $45.50" },
          styling: { width: "100" },
        },
        {
          id: "medicine_free_amount",
          type: "paragraph",
          label: "Medicine Free",
          properties: { content: "Medicine Free: $5.20" },
          styling: { width: "100" },
        },
        {
          id: "total_amount",
          type: "paragraph",
          label: "Total Amount",
          properties: { content: "Total Amount: $50.70" },
          styling: { width: "100" },
        },
      ],
    },
    {
      id: "step-5",
      title: "Done",
      subtitle: "Booking Confirmed!",
      description: "",
      fields: [
        {
          id: "booking_confirmed_message",
          type: "heading",
          label: "Booking Confirmed!",
          properties: { content: "Booking Confirmed!", level: "h2" },
          styling: { width: "100", alignment: "center" },
        },
        {
          id: "clinic_info_done_display",
          type: "paragraph",
          label: "Clinic Info",
          properties: { content: `Clinic: Johnson Charles<br/>East 42nd Street Market Place<br/>New York, 10017` },
          styling: { width: "50" },
        },
        {
          id: "doctor_info_done_display",
          type: "paragraph",
          label: "Doctor Info",
          properties: { content: `Doctor: Dr. David Martin, MMBS` },
          styling: { width: "50" },
        },
        {
          id: "services_done_display",
          type: "paragraph",
          label: "Services",
          properties: { content: `Services: Visit Doctor` },
          styling: { width: "50" },
        },
        {
          id: "datetime_done_display",
          type: "paragraph",
          label: "Date & Time",
          properties: { content: `Date & Time: 02.00pm 16 April,` },
          styling: { width: "50" },
        },
        {
          id: "qr_code_section",
          type: "spacer", // Using spacer to represent the QR code area visually
          label: "QR Code Placeholder",
          properties: { height: "120px" },
          styling: { width: "50" },
        },
        {
          id: "booking_number_display",
          type: "heading",
          label: "Booking Number",
          properties: { content: "Booking Number: DHW553894", level: "h3" },
          styling: { width: "50" },
        },
        {
          id: "download_qr_button_link",
          type: "paragraph",
          label: "Download QR Code",
          properties: { content: '<a href="#" class="text-purple-600 hover:underline">Download Qr Code</a>' },
          styling: { width: "50" },
        },
      ],
    },
  ],
  styling: {
    theme: "light",
    primaryColor: "#6B46C1", // Deep Purple
    secondaryColor: "#E2E8F0", // Light Gray
    accentColor: "#4299E1", // Calm Blue
    backgroundColor: "#F8FAFC", // Off-white
    textColor: "#1A202C", // Dark Gray
    fontFamily: "Inter",
    fontSize: "16px",
    borderRadius: "0.5rem",
    spacing: "1rem",
    animation: true,
  },
  settings: {
    showProgressBar: true,
    progressStyle: "steps",
    allowBackNavigation: true,
    saveProgress: false,
    showStepNumbers: true,
    submitButtonText: "CONFIRM PAYMENT",
    backButtonText: "Back",
    nextButtonText: "Next",
    requiredFieldIndicator: "*",
    validationTiming: "onSubmit",
    autoSave: false,
    confirmBeforeExit: true,
  },
  metadata: {
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: "1.0.0",
    author: "Form Builder",
  },
}

export default function FormBuilder() {
  const [config, setConfig] = useState<FormConfig>(initialConfig)
  const [currentStepId, setCurrentStepId] = useState(config.steps[0].id)
  const [selectedField, setSelectedField] = useState<FormField | null>(null)
  const [activeTab, setActiveTab] = useState("builder")
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "tablet" | "mobile">("desktop")

  const currentStep = config.steps.find((step) => step.id === currentStepId)!

  const generateId = useCallback(() => `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, [])

  const updateStep = useCallback((stepId: string, updates: Partial<FormStep>) => {
    setConfig((prev) => ({
      ...prev,
      steps: prev.steps.map((step) => (step.id === stepId ? { ...step, ...updates } : step)),
      metadata: {
        ...prev.metadata,
        updatedAt: new Date().toISOString(),
      },
    }))
  }, [])

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event

      if (!over) return

      // Handle field reordering within a step
      if (active.data.current?.type === "field" && over.data.current?.type === "field") {
        const activeIndex = currentStep.fields.findIndex((f) => f.id === active.id)
        const overIndex = currentStep.fields.findIndex((f) => f.id === over.id)

        if (activeIndex !== overIndex) {
          const newFields = arrayMove(currentStep.fields, activeIndex, overIndex)
          updateStep(currentStepId, { fields: newFields })
        }
      }
    },
    [currentStep, currentStepId, updateStep],
  )

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      const { active, over } = event

      if (!over) return

      // Handle dropping new fields from library
      if (active.data.current?.type === "field" && over.data.current?.type === "step") {
        const fieldType = active.data.current.fieldType
        const defaultConfig = active.data.current.defaultConfig
        const fieldTemplate = fieldCategories.flatMap((category) => category.fields).find((f) => f.type === fieldType)

        if (fieldTemplate) {
          const newField: FormField = {
            id: generateId(),
            type: fieldType,
            ...defaultConfig,
            ...fieldTemplate.defaultConfig,
          }

          const stepId = over.data.current.stepId
          const step = config.steps.find((s) => s.id === stepId)
          if (step) {
            updateStep(stepId, { fields: [...step.fields, newField] })
          }
        }
      }
    },
    [config.steps, generateId, updateStep],
  )

  const updateConfig = useCallback((updates: Partial<FormConfig>) => {
    setConfig((prev) => ({
      ...prev,
      ...updates,
      metadata: {
        ...prev.metadata,
        updatedAt: new Date().toISOString(),
      },
    }))
  }, [])

  const addStep = useCallback(() => {
    const newStep: FormStep = {
      id: `step-${Date.now()}`,
      title: `Step ${config.steps.length + 1}`,
      subtitle: "",
      description: "",
      fields: [],
    }
    setConfig((prev) => ({
      ...prev,
      steps: [...prev.steps, newStep],
    }))
    setCurrentStepId(newStep.id)
  }, [config.steps.length])

  const deleteStep = useCallback(
    (stepId: string) => {
      if (config.steps.length <= 1) return

      setConfig((prev) => ({
        ...prev,
        steps: prev.steps.filter((step) => step.id !== stepId),
      }))

      if (currentStepId === stepId) {
        setCurrentStepId(config.steps[0].id)
      }
    },
    [config.steps, currentStepId],
  )

  const duplicateStep = useCallback(
    (stepId: string) => {
      const stepToDuplicate = config.steps.find((step) => step.id === stepId)
      if (!stepToDuplicate) return

      const newStep: FormStep = {
        ...stepToDuplicate,
        id: `step-${Date.now()}`,
        title: `${stepToDuplicate.title} (Copy)`,
        fields: stepToDuplicate.fields.map((field) => ({
          ...field,
          id: generateId(),
        })),
      }

      setConfig((prev) => ({
        ...prev,
        steps: [...prev.steps, newStep],
      }))
    },
    [config.steps, generateId],
  )

  const reorderSteps = useCallback((fromIndex: number, toIndex: number) => {
    setConfig((prev) => ({
      ...prev,
      steps: arrayMove(prev.steps, fromIndex, toIndex),
    }))
  }, [])

  const updateField = useCallback(
    (fieldId: string, updates: Partial<FormField>) => {
      const newFields = currentStep.fields.map((field) => (field.id === fieldId ? { ...field, ...updates } : field))
      updateStep(currentStepId, { fields: newFields })

      if (selectedField?.id === fieldId) {
        setSelectedField({ ...selectedField, ...updates })
      }
    },
    [currentStep.fields, currentStepId, selectedField, updateStep],
  )

  const deleteField = useCallback(
    (fieldId: string) => {
      const newFields = currentStep.fields.filter((field) => field.id !== fieldId)
      updateStep(currentStepId, { fields: newFields })

      if (selectedField?.id === fieldId) {
        setSelectedField(null)
      }
    },
    [currentStep.fields, currentStepId, selectedField, updateStep],
  )

  const exportConfig = useCallback(() => {
    const dataStr = JSON.stringify(config, null, 2)
    const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr)
    const exportFileDefaultName = `${config.title.toLowerCase().replace(/\s+/g, "-")}-config.json`

    const linkElement = document.createElement("a")
    linkElement.setAttribute("href", dataUri)
    linkElement.setAttribute("download", exportFileDefaultName)
    linkElement.click()
  }, [config])

  const importConfig = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importedConfig = JSON.parse(e.target?.result as string)
        setConfig(importedConfig)
        setCurrentStepId(importedConfig.steps[0]?.id || "")
        setSelectedField(null)
        // Clear the input value so the same file can be selected again
        event.target.value = ""
      } catch (error) {
        console.error("Failed to import config:", error)
        // You could add a toast notification here
      }
    }
    reader.readAsText(file)
  }, [])

  const getPreviewWidth = () => {
    switch (previewDevice) {
      case "mobile":
        return "375px"
      case "tablet":
        return "768px"
      default:
        return "100%"
    }
  }

  return (
    <TooltipProvider>
      <div className="h-screen flex flex-col bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b shadow-sm">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Form Builder</h1>
                <p className="text-sm text-gray-600">Create professional forms with drag & drop</p>
              </div>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                v{config.metadata.version}
              </Badge>
            </div>

            <div className="flex items-center gap-3">
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="relative">
                    <Button variant="outline" size="sm" onClick={() => document.getElementById("import-file")?.click()}>
                      <Upload className="h-4 w-4 mr-2" />
                      Import
                    </Button>
                    <input id="import-file" type="file" accept=".json" onChange={importConfig} className="hidden" />
                  </div>
                </TooltipTrigger>
                <TooltipContent>Import form configuration</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm" onClick={exportConfig}>
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Export form configuration</TooltipContent>
              </Tooltip>

              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                <Save className="h-4 w-4 mr-2" />
                Save Form
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <div className="bg-white border-b px-6 py-2">
              <TabsList className="grid w-fit grid-cols-3">
                <TabsTrigger value="builder" className="flex items-center gap-2">
                  <Layout className="h-4 w-4" />
                  Builder
                </TabsTrigger>
                <TabsTrigger value="preview" className="flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Preview
                </TabsTrigger>
                <TabsTrigger value="settings" className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  Settings
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="builder" className="flex-1 flex overflow-hidden mt-0">
              <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd} onDragOver={handleDragOver}>
                {/* Left Sidebar - Field Library */}
                <div className="w-80 bg-white border-r overflow-hidden">
                  <FieldLibraryPanel />
                </div>

                {/* Center Area: Step Manager (left) and Canvas (right) */}
                <div className="flex-1 flex overflow-hidden">
                  {/* Step Manager as a sidebar */}
                  <div className="w-64 bg-white border-r overflow-y-auto p-4">
                    <StepManager
                      steps={config.steps}
                      currentStepId={currentStepId}
                      onStepSelect={setCurrentStepId}
                      onStepAdd={addStep}
                      onStepDelete={deleteStep}
                      onStepUpdate={updateStep}
                      onStepDuplicate={duplicateStep}
                      onStepReorder={reorderSteps}
                    />
                  </div>

                  {/* Canvas */}
                  <div className="flex-1 overflow-y-auto p-6">
                    <div className="max-w-4xl mx-auto space-y-6">
                      <DroppableCanvas
                        step={currentStep}
                        onFieldSelect={setSelectedField}
                        selectedFieldId={selectedField?.id}
                        onFieldUpdate={updateField}
                        onFieldDelete={deleteField}
                      />
                    </div>
                  </div>
                </div>

                {/* Right Sidebar - Properties */}
                <div className="w-80 bg-white border-l overflow-hidden">
                  <PropertyPanel
                    field={selectedField}
                    onUpdate={(updates) => {
                      if (selectedField) {
                        updateField(selectedField.id, updates)
                      }
                    }}
                  />
                </div>
              </DndContext>
            </TabsContent>

            <TabsContent value="preview" className="flex-1 overflow-hidden mt-0">
              <div className="h-full flex flex-col">
                {/* Preview Controls */}
                <div className="bg-white border-b px-6 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-700">Preview Device:</span>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant={previewDevice === "desktop" ? "default" : "outline"}
                        onClick={() => setPreviewDevice("desktop")}
                      >
                        <Monitor className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant={previewDevice === "tablet" ? "default" : "outline"}
                        onClick={() => setPreviewDevice("tablet")}
                      >
                        <Tablet className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant={previewDevice === "mobile" ? "default" : "outline"}
                        onClick={() => setPreviewDevice("mobile")}
                      >
                        <Smartphone className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <Badge variant="secondary">
                    {config.steps.reduce((total, step) => total + step.fields.length, 0)} fields
                  </Badge>
                </div>

                {/* Preview Area */}
                <div className="flex-1 overflow-y-auto px-6 bg-gray-100">
                  <div className="mx-auto transition-all duration-300" style={{ width: getPreviewWidth() }}>
                    <FormPreview config={config} />
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="settings" className="flex-1 overflow-y-auto mt-0">
              <div className="max-w-4xl mx-auto space-y-6 p-6">
                {/* Form Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5" />
                      Form Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label className="text-sm font-medium">Form Title</Label>
                        <Input
                          value={config.title}
                          onChange={(e) => updateConfig({ title: e.target.value })}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Form ID</Label>
                        <Input
                          value={config.id}
                          onChange={(e) => updateConfig({ id: e.target.value })}
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Description</Label>
                      <Input
                        value={config.description || ""}
                        onChange={(e) => updateConfig({ description: e.target.value })}
                        placeholder="Brief description of your form"
                        className="mt-1"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Styling Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Palette className="w-5 h-5" />
                      Styling & Theme
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <Label className="text-sm font-medium">Primary Color</Label>
                        <div className="flex gap-2 mt-1">
                          <Input
                            type="color"
                            value={config.styling.primaryColor}
                            onChange={(e) =>
                              updateConfig({
                                styling: { ...config.styling, primaryColor: e.target.value },
                              })
                            }
                            className="w-12 h-10 p-1"
                          />
                          <Input
                            value={config.styling.primaryColor}
                            onChange={(e) =>
                              updateConfig({
                                styling: { ...config.styling, primaryColor: e.target.value },
                              })
                            }
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Secondary Color</Label>
                        <div className="flex gap-2 mt-1">
                          <Input
                            type="color"
                            value={config.styling.secondaryColor}
                            onChange={(e) =>
                              updateConfig({
                                styling: { ...config.styling, secondaryColor: e.target.value },
                              })
                            }
                            className="w-12 h-10 p-1"
                          />
                          <Input
                            value={config.styling.secondaryColor}
                            onChange={(e) =>
                              updateConfig({
                                styling: { ...config.styling, secondaryColor: e.target.value },
                              })
                            }
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Accent Color</Label>
                        <div className="flex gap-2 mt-1">
                          <Input
                            type="color"
                            value={config.styling.accentColor}
                            onChange={(e) =>
                              updateConfig({
                                styling: { ...config.styling, accentColor: e.target.value },
                              })
                            }
                            className="w-12 h-10 p-1"
                          />
                          <Input
                            value={config.styling.accentColor}
                            onChange={(e) =>
                              updateConfig({
                                styling: { ...config.styling, accentColor: e.target.value },
                              })
                            }
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label className="text-sm font-medium">Font Family</Label>
                        <Select
                          value={config.styling.fontFamily}
                          onValueChange={(value) =>
                            updateConfig({
                              styling: { ...config.styling, fontFamily: value },
                            })
                          }
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Inter">Inter</SelectItem>
                            <SelectItem value="Roboto">Roboto</SelectItem>
                            <SelectItem value="Open Sans">Open Sans</SelectItem>
                            <SelectItem value="Lato">Lato</SelectItem>
                            <SelectItem value="Poppins">Poppins</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Theme</Label>
                        <Select
                          value={config.styling.theme}
                          onValueChange={(value) =>
                            updateConfig({
                              styling: { ...config.styling, theme: value as any },
                            })
                          }
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="light">Light</SelectItem>
                            <SelectItem value="dark">Dark</SelectItem>
                            <SelectItem value="auto">Auto</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Form Behavior */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      Form Behavior
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium">Show Progress Bar</Label>
                          <Switch
                            checked={config.settings.showProgressBar}
                            onCheckedChange={(checked) =>
                              updateConfig({
                                settings: { ...config.settings, showProgressBar: checked },
                              })
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium">Allow Back Navigation</Label>
                          <Switch
                            checked={config.settings.allowBackNavigation}
                            onCheckedChange={(checked) =>
                              updateConfig({
                                settings: { ...config.settings, allowBackNavigation: checked },
                              })
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium">Save Progress</Label>
                          <Switch
                            checked={config.settings.saveProgress}
                            onCheckedChange={(checked) =>
                              updateConfig({
                                settings: { ...config.settings, saveProgress: checked },
                              })
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium">Auto Save</Label>
                          <Switch
                            checked={config.settings.autoSave}
                            onCheckedChange={(checked) =>
                              updateConfig({
                                settings: { ...config.settings, autoSave: checked },
                              })
                            }
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium">Progress Style</Label>
                          <Select
                            value={config.settings.progressStyle}
                            onValueChange={(value) =>
                              updateConfig({
                                settings: { ...config.settings, progressStyle: value as any },
                              })
                            }
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="line">Progress Line</SelectItem>
                              <SelectItem value="steps">Step Indicators</SelectItem>
                              <SelectItem value="circle">Circular Progress</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label className="text-sm font-medium">Validation Timing</Label>
                          <Select
                            value={config.settings.validationTiming}
                            onValueChange={(value) =>
                              updateConfig({
                                settings: { ...config.settings, validationTiming: value as any },
                              })
                            }
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="onSubmit">On Submit</SelectItem>
                              <SelectItem value="onChange">On Change</SelectItem>
                              <SelectItem value="onBlur">On Blur</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Submit Button Text</Label>
                        <Input
                          value={config.settings.submitButtonText}
                          onChange={(e) =>
                            updateConfig({
                              settings: { ...config.settings, submitButtonText: e.target.value },
                            })
                          }
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Next Button Text</Label>
                        <Input
                          value={config.settings.nextButtonText}
                          onChange={(e) =>
                            updateConfig({
                              settings: { ...config.settings, nextButtonText: e.target.value },
                            })
                          }
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Back Button Text</Label>
                        <Input
                          value={config.settings.backButtonText}
                          onChange={(e) =>
                            updateConfig({
                              settings: { ...config.settings, backButtonText: e.target.value },
                            })
                          }
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Form Statistics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Code className="w-5 h-5" />
                      Form Statistics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{config.steps.length}</div>
                        <div className="text-sm text-blue-600">Steps</div>
                      </div>

                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {config.steps.reduce((total, step) => total + step.fields.length, 0)}
                        </div>
                        <div className="text-sm text-green-600">Fields</div>
                      </div>

                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">
                          {config.steps.reduce(
                            (total, step) => total + step.fields.filter((field) => field.required).length,
                            0,
                          )}
                        </div>
                        <div className="text-sm text-purple-600">Required</div>
                      </div>

                      <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">
                          {new Set(config.steps.flatMap((step) => step.fields.map((field) => field.type))).size}
                        </div>
                        <div className="text-sm text-orange-600">Field Types</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </TooltipProvider>
  )
}
