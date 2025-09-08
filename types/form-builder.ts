export interface FormField {
  id: string
  type:
    | "text"
    | "email"
    | "phone"
    | "number"
    | "textarea"
    | "select"
    | "multiselect"
    | "checkbox"
    | "radio"
    | "date"
    | "time"
    | "datetime"
    | "file"
    | "calendar"
    | "time-slots"
    | "payment"
    | "signature"
    | "rating"
    | "slider"
    | "heading"
    | "paragraph"
    | "divider"
    | "spacer"
  label: string
  placeholder?: string
  description?: string
  required?: boolean
  options?: Array<{ label: string; value: string; disabled?: boolean }>
  validation?: {
    minLength?: number
    maxLength?: number
    min?: number
    max?: number
    pattern?: string
    message?: string
    custom?: string
  }
  styling?: {
    width?: "25" | "33" | "50" | "66" | "75" | "100"
    alignment?: "left" | "center" | "right"
    size?: "sm" | "md" | "lg"
    variant?: "default" | "filled" | "outlined"
    color?: string
    backgroundColor?: string
    borderRadius?: string
    margin?: string
    padding?: string
  }
  conditional?: {
    field: string
    operator: "equals" | "not_equals" | "contains" | "greater_than" | "less_than"
    value: string
  }
  properties?: Record<string, any>
}

export interface FormStep {
  id: string
  title: string
  subtitle?: string
  description?: string
  icon?: string
  fields: FormField[]
  validation?: {
    required?: string[]
    custom?: string
  }
  styling?: {
    backgroundColor?: string
    backgroundImage?: string
    textColor?: string
  }
}

export interface FormConfig {
  id: string
  title: string
  description?: string
  steps: FormStep[]
  styling: {
    theme: "light" | "dark" | "auto"
    primaryColor: string
    secondaryColor: string
    accentColor: string
    backgroundColor: string
    textColor: string
    fontFamily: string
    fontSize: string
    borderRadius: string
    spacing: string
    animation: boolean
  }
  settings: {
    showProgressBar: boolean
    progressStyle: "line" | "circle" | "steps"
    allowBackNavigation: boolean
    saveProgress: boolean
    showStepNumbers: boolean
    submitButtonText: string
    backButtonText: string
    nextButtonText: string
    requiredFieldIndicator: "*" | "required" | "optional"
    validationTiming: "onSubmit" | "onChange" | "onBlur"
    autoSave: boolean
    confirmBeforeExit: boolean
  }
  integrations?: {
    webhook?: string
    email?: {
      to: string
      subject: string
      template: string
    }
    database?: {
      type: "supabase" | "firebase" | "mongodb"
      config: Record<string, any>
    }
  }
  metadata: {
    createdAt: string
    updatedAt: string
    version: string
    author: string
  }
}
