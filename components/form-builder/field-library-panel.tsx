"use client"

import { useState } from "react"
import { fieldCategories } from "./field-library"
import { DraggableField } from "./draggable-field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Search, ChevronDown, ChevronRight } from "lucide-react"

export function FieldLibraryPanel() {
  const [searchTerm, setSearchTerm] = useState("")
  const [openCategories, setOpenCategories] = useState<string[]>(["basic"])

  const toggleCategory = (categoryId: string) => {
    setOpenCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId],
    )
  }

  const filteredCategories = fieldCategories
    .map((category) => ({
      ...category,
      fields: category.fields.filter(
        (field) =>
          field.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
          field.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          field.type.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    }))
    .filter((category) => category.fields.length > 0)

  return (
    <Card className="h-full flex flex-col border-none shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-purple-100 text-purple-600">
            <Search className="w-4 h-4" />
          </div>
          Field Library
        </CardTitle>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search fields..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto space-y-2 p-3">
        {filteredCategories.map((category) => (
          <Collapsible
            key={category.id}
            open={openCategories.includes(category.id)}
            onOpenChange={() => toggleCategory(category.id)}
          >
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                className="w-full justify-between p-2 h-auto font-medium text-left hover:bg-gray-50"
              >
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded bg-gray-100 text-gray-600">{category.icon}</div>
                  <span className="text-sm">{category.name}</span>
                  <span className="text-xs text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                    {category.fields.length}
                  </span>
                </div>
                {openCategories.includes(category.id) ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </Button>
            </CollapsibleTrigger>

            <CollapsibleContent className="space-y-2 mt-2">
              {category.fields.map((field) => (
                <DraggableField key={field.type} field={field} />
              ))}
            </CollapsibleContent>
          </Collapsible>
        ))}

        {filteredCategories.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No fields found</p>
            <p className="text-xs">Try adjusting your search terms</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
