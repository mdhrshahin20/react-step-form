"use client"

import { useState } from "react"
import type { FormField } from "../../types/form-builder"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Plus, Trash2, Settings, ChevronDown, ChevronRight, AlertCircle } from "lucide-react"

interface PropertyPanelProps {
  field: FormField | null
  onUpdate: (updates: Partial<FormField>) => void
}

export function PropertyPanel({ field, onUpdate }: PropertyPanelProps) {
  const [activeTab, setActiveTab] = useState("general")
  const [openSections, setOpenSections] = useState<string[]>(["basic", "validation"])

  const toggleSection = (section: string) => {
    setOpenSections((prev) => (prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]))
  }

  if (!field) {
    return (
      <Card className="h-full border-none shadow-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Properties
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center h-64 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Settings className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="font-medium text-gray-900 mb-2">No field selected</h3>
          <p className="text-sm text-gray-500 max-w-xs">
            Select a field from the canvas to edit its properties and settings
          </p>
        </CardContent>
      </Card>
    )
  }

  const updateOptions = (options: Array<{ label: string; value: string; disabled?: boolean }>) => {
    onUpdate({ options })
  }

  const addOption = () => {
    const currentOptions = field.options || []
    const newOption = {
      label: `Option ${currentOptions.length + 1}`,
      value: `option${currentOptions.length + 1}`,
      disabled: false,
    }
    updateOptions([...currentOptions, newOption])
  }

  const removeOption = (index: number) => {
    const currentOptions = field.options || []
    updateOptions(currentOptions.filter((_, i) => i !== index))
  }

  const updateOption = (index: number, updates: Partial<{ label: string; value: string; disabled: boolean }>) => {
    const currentOptions = field.options || []
    const newOptions = [...currentOptions]
    newOptions[index] = { ...newOptions[index], ...updates }
    updateOptions(newOptions)
  }

  return (
    <Card className="h-full flex flex-col border-none shadow-none">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Properties
          </CardTitle>
          <Badge variant="secondary" className="text-xs">
            {field.type}
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="truncate font-medium">{field.label}</span>
          {field.required && (
            <Badge variant="destructive" className="text-xs">
              Required
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-0">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <TabsList className="grid w-full grid-cols-3 mx-3">
            <TabsTrigger value="general" className="text-xs">
              General
            </TabsTrigger>
            <TabsTrigger value="styling" className="text-xs">
              Style
            </TabsTrigger>
            <TabsTrigger value="advanced" className="text-xs">
              Advanced
            </TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-y-auto">
            <TabsContent value="general" className="space-y-4 p-3 mt-0">
              {/* Basic Properties */}
              <Collapsible open={openSections.includes("basic")} onOpenChange={() => toggleSection("basic")}>
                <CollapsibleTrigger className="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded">
                  <span className="font-medium text-sm">Basic Properties</span>
                  {openSections.includes("basic") ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-3 pt-2">
                  <div>
                    <Label className="text-xs font-medium">Field Label</Label>
                    <Input value={field.label} onChange={(e) => onUpdate({ label: e.target.value })} className="mt-1" />
                  </div>

                  {(field.type === "text" ||
                    field.type === "email" ||
                    field.type === "phone" ||
                    field.type === "number" ||
                    field.type === "textarea" ||
                    field.type === "select") && (
                    <div>
                      <Label className="text-xs font-medium">Placeholder</Label>
                      <Input
                        value={field.placeholder || ""}
                        onChange={(e) => onUpdate({ placeholder: e.target.value })}
                        className="mt-1"
                      />
                    </div>
                  )}

                  <div>
                    <Label className="text-xs font-medium">Description</Label>
                    <Textarea
                      value={field.description || ""}
                      onChange={(e) => onUpdate({ description: e.target.value })}
                      placeholder="Optional help text for users"
                      className="mt-1 min-h-[60px]"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-medium">Required Field</Label>
                    <Switch checked={field.required || false} onCheckedChange={(required) => onUpdate({ required })} />
                  </div>
                </CollapsibleContent>
              </Collapsible>

              {/* Options for select, radio, etc. */}
              {(field.type === "select" ||
                field.type === "multiselect" ||
                field.type === "radio" ||
                field.type === "time-slots") && (
                <Collapsible open={openSections.includes("options")} onOpenChange={() => toggleSection("options")}>
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded">
                    <span className="font-medium text-sm">Options</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {field.options?.length || 0}
                      </Badge>
                      {openSections.includes("options") ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-3 pt-2">
                    <div className="space-y-2">
                      {field.options?.map((option, index) => (
                        <div key={index} className="flex gap-2 items-start">
                          <div className="flex-1 space-y-1">
                            <Input
                              placeholder="Label"
                              value={option.label}
                              onChange={(e) => updateOption(index, { label: e.target.value })}
                              className="text-xs"
                            />
                            <Input
                              placeholder="Value"
                              value={option.value}
                              onChange={(e) => updateOption(index, { value: e.target.value })}
                              className="text-xs"
                            />
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => removeOption(index)}
                            className="mt-0.5 h-8 w-8 p-0"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                    <Button size="sm" variant="outline" onClick={addOption} className="w-full bg-transparent">
                      <Plus className="h-3 w-3 mr-1" />
                      Add Option
                    </Button>
                  </CollapsibleContent>
                </Collapsible>
              )}

              {/* Content for text elements */}
              {(field.type === "heading" || field.type === "paragraph") && (
                <Collapsible open={openSections.includes("content")} onOpenChange={() => toggleSection("content")}>
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded">
                    <span className="font-medium text-sm">Content</span>
                    {openSections.includes("content") ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-3 pt-2">
                    {field.type === "heading" && (
                      <div>
                        <Label className="text-xs font-medium">Heading Level</Label>
                        <Select
                          value={field.properties?.level || "h2"}
                          onValueChange={(level) =>
                            onUpdate({
                              properties: { ...field.properties, level },
                            })
                          }
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="h1">H1 - Main Title</SelectItem>
                            <SelectItem value="h2">H2 - Section</SelectItem>
                            <SelectItem value="h3">H3 - Subsection</SelectItem>
                            <SelectItem value="h4">H4 - Minor Heading</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                    <div>
                      <Label className="text-xs font-medium">Content</Label>
                      <Textarea
                        value={field.properties?.content || ""}
                        onChange={(e) =>
                          onUpdate({
                            properties: { ...field.properties, content: e.target.value },
                          })
                        }
                        className="mt-1 min-h-[80px]"
                      />
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              )}

              {/* Validation */}
              {(field.type === "text" ||
                field.type === "email" ||
                field.type === "phone" ||
                field.type === "number" ||
                field.type === "textarea") && (
                <Collapsible
                  open={openSections.includes("validation")}
                  onOpenChange={() => toggleSection("validation")}
                >
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded">
                    <span className="font-medium text-sm">Validation</span>
                    {openSections.includes("validation") ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-3 pt-2">
                    {(field.type === "text" || field.type === "textarea") && (
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label className="text-xs font-medium">Min Length</Label>
                          <Input
                            type="number"
                            value={field.validation?.minLength || ""}
                            onChange={(e) =>
                              onUpdate({
                                validation: {
                                  ...field.validation,
                                  minLength: Number.parseInt(e.target.value) || undefined,
                                },
                              })
                            }
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-xs font-medium">Max Length</Label>
                          <Input
                            type="number"
                            value={field.validation?.maxLength || ""}
                            onChange={(e) =>
                              onUpdate({
                                validation: {
                                  ...field.validation,
                                  maxLength: Number.parseInt(e.target.value) || undefined,
                                },
                              })
                            }
                            className="mt-1"
                          />
                        </div>
                      </div>
                    )}

                    {field.type === "number" && (
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label className="text-xs font-medium">Min Value</Label>
                          <Input
                            type="number"
                            value={field.validation?.min || ""}
                            onChange={(e) =>
                              onUpdate({
                                validation: {
                                  ...field.validation,
                                  min: Number.parseInt(e.target.value) || undefined,
                                },
                              })
                            }
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-xs font-medium">Max Value</Label>
                          <Input
                            type="number"
                            value={field.validation?.max || ""}
                            onChange={(e) =>
                              onUpdate({
                                validation: {
                                  ...field.validation,
                                  max: Number.parseInt(e.target.value) || undefined,
                                },
                              })
                            }
                            className="mt-1"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <Label className="text-xs font-medium">Custom Error Message</Label>
                      <Input
                        value={field.validation?.message || ""}
                        onChange={(e) =>
                          onUpdate({
                            validation: {
                              ...field.validation,
                              message: e.target.value,
                            },
                          })
                        }
                        placeholder="This field is invalid"
                        className="mt-1"
                      />
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              )}
            </TabsContent>

            <TabsContent value="styling" className="space-y-4 p-3 mt-0">
              {/* Layout */}
              <Collapsible open={openSections.includes("layout")} onOpenChange={() => toggleSection("layout")}>
                <CollapsibleTrigger className="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded">
                  <span className="font-medium text-sm">Layout</span>
                  {openSections.includes("layout") ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-3 pt-2">
                  <div>
                    <Label className="text-xs font-medium">Field Width</Label>
                    <Select
                      value={field.styling?.width || "100"}
                      onValueChange={(width) =>
                        onUpdate({
                          styling: { ...field.styling, width: width as any },
                        })
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="25">25% - Quarter</SelectItem>
                        <SelectItem value="33">33% - Third</SelectItem>
                        <SelectItem value="50">50% - Half</SelectItem>
                        <SelectItem value="66">66% - Two Thirds</SelectItem>
                        <SelectItem value="75">75% - Three Quarters</SelectItem>
                        <SelectItem value="100">100% - Full Width</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-xs font-medium">Alignment</Label>
                    <Select
                      value={field.styling?.alignment || "left"}
                      onValueChange={(alignment) =>
                        onUpdate({
                          styling: { ...field.styling, alignment: alignment as any },
                        })
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="left">Left</SelectItem>
                        <SelectItem value="center">Center</SelectItem>
                        <SelectItem value="right">Right</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-xs font-medium">Size</Label>
                    <Select
                      value={field.styling?.size || "md"}
                      onValueChange={(size) =>
                        onUpdate({
                          styling: { ...field.styling, size: size as any },
                        })
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sm">Small</SelectItem>
                        <SelectItem value="md">Medium</SelectItem>
                        <SelectItem value="lg">Large</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CollapsibleContent>
              </Collapsible>

              {/* Colors */}
              <Collapsible open={openSections.includes("colors")} onOpenChange={() => toggleSection("colors")}>
                <CollapsibleTrigger className="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded">
                  <span className="font-medium text-sm">Colors</span>
                  {openSections.includes("colors") ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-3 pt-2">
                  <div>
                    <Label className="text-xs font-medium">Text Color</Label>
                    <div className="flex gap-2 mt-1">
                      <Input
                        type="color"
                        value={field.styling?.color || "#000000"}
                        onChange={(e) =>
                          onUpdate({
                            styling: { ...field.styling, color: e.target.value },
                          })
                        }
                        className="w-12 h-8 p-1"
                      />
                      <Input
                        value={field.styling?.color || "#000000"}
                        onChange={(e) =>
                          onUpdate({
                            styling: { ...field.styling, color: e.target.value },
                          })
                        }
                        placeholder="#000000"
                        className="flex-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-xs font-medium">Background Color</Label>
                    <div className="flex gap-2 mt-1">
                      <Input
                        type="color"
                        value={field.styling?.backgroundColor || "#ffffff"}
                        onChange={(e) =>
                          onUpdate({
                            styling: { ...field.styling, backgroundColor: e.target.value },
                          })
                        }
                        className="w-12 h-8 p-1"
                      />
                      <Input
                        value={field.styling?.backgroundColor || "#ffffff"}
                        onChange={(e) =>
                          onUpdate({
                            styling: { ...field.styling, backgroundColor: e.target.value },
                          })
                        }
                        placeholder="#ffffff"
                        className="flex-1"
                      />
                    </div>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-4 p-3 mt-0">
              {/* Conditional Logic */}
              <Collapsible
                open={openSections.includes("conditional")}
                onOpenChange={() => toggleSection("conditional")}
              >
                <CollapsibleTrigger className="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded">
                  <span className="font-medium text-sm">Conditional Logic</span>
                  <div className="flex items-center gap-2">
                    {field.conditional && (
                      <Badge variant="secondary" className="text-xs">
                        Active
                      </Badge>
                    )}
                    {openSections.includes("conditional") ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </div>
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-3 pt-2">
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    {" "}
                    {/* Updated color */}
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-purple-600" /> {/* Updated color */}
                      <span className="text-sm font-medium text-purple-900">Show/Hide Logic</span> {/* Updated color */}
                    </div>
                    <p className="text-xs text-purple-700">
                      {" "}
                      {/* Updated color */}
                      This field will only be shown when the specified condition is met
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs font-medium">Show when field</Label>
                      <Input
                        value={field.conditional?.field || ""}
                        onChange={(e) =>
                          onUpdate({
                            conditional: { ...field.conditional, field: e.target.value },
                          })
                        }
                        placeholder="field_id"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label className="text-xs font-medium">Condition</Label>
                      <Select
                        value={field.conditional?.operator || "equals"}
                        onValueChange={(operator) =>
                          onUpdate({
                            conditional: { ...field.conditional, operator: operator as any },
                          })
                        }
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="equals">Equals</SelectItem>
                          <SelectItem value="not_equals">Not Equals</SelectItem>
                          <SelectItem value="contains">Contains</SelectItem>
                          <SelectItem value="greater_than">Greater Than</SelectItem>
                          <SelectItem value="less_than">Less Than</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-xs font-medium">Value</Label>
                      <Input
                        value={field.conditional?.value || ""}
                        onChange={(e) =>
                          onUpdate({
                            conditional: { ...field.conditional, value: e.target.value },
                          })
                        }
                        placeholder="comparison value"
                        className="mt-1"
                      />
                    </div>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onUpdate({ conditional: undefined })}
                      className="w-full text-red-600 hover:text-red-700"
                    >
                      Remove Conditional Logic
                    </Button>
                  </div>
                </CollapsibleContent>
              </Collapsible>

              {/* Custom Properties */}
              {field.type === "spacer" && (
                <Collapsible
                  open={openSections.includes("properties")}
                  onOpenChange={() => toggleSection("properties")}
                >
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded">
                    <span className="font-medium text-sm">Properties</span>
                    {openSections.includes("properties") ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-3 pt-2">
                    <div>
                      <Label className="text-xs font-medium">Height</Label>
                      <Input
                        value={field.properties?.height || "20px"}
                        onChange={(e) =>
                          onUpdate({
                            properties: { ...field.properties, height: e.target.value },
                          })
                        }
                        placeholder="20px"
                        className="mt-1"
                      />
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              )}
            </TabsContent>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  )
}
