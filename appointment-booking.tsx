"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CalendarIcon, ChevronLeft, ChevronRight, Info } from "lucide-react"
import { cn } from "@/lib/utils"

interface BookingData {
  treatment: string
  doctor: string
  date: Date | undefined
  time: string
  fullName: string
  phone: string
  email: string
  note: string
  paymentMethod: string
  cardNumber: string
  cardHolder: string
  expiryMonth: string
  expiryYear: string
  cvc: string
  saveDetails: boolean
}

const steps = [
  { id: 1, name: "Services", key: "services" },
  { id: 2, name: "Date & Time", key: "datetime" },
  { id: 3, name: "Details", key: "details" },
  { id: 4, name: "Payment", key: "payment" },
  { id: 5, name: "Done", key: "done" },
]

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

export default function AppointmentBooking() {
  const [currentStep, setCurrentStep] = useState(1)
  const [bookingData, setBookingData] = useState<BookingData>({
    treatment: "",
    doctor: "",
    date: undefined,
    time: "",
    fullName: "",
    phone: "",
    email: "",
    note: "",
    paymentMethod: "stripe",
    cardNumber: "",
    cardHolder: "",
    expiryMonth: "",
    expiryYear: "",
    cvc: "",
    saveDetails: false,
  })

  const updateBookingData = (field: keyof BookingData, value: any) => {
    setBookingData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const generateBookingNumber = () => {
    return "DHW" + Math.random().toString(36).substr(2, 6).toUpperCase()
  }

  const StepIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        {steps.map((step, index) => (
          <div key={step.id} className="flex flex-col items-center">
            <div className="text-sm font-medium mb-2" style={{ color: currentStep >= step.id ? "#7c3aed" : "#9ca3af" }}>
              {step.name}
            </div>
            <div className="flex items-center">
              <div className={cn("w-4 h-4 rounded-full", currentStep >= step.id ? "bg-purple-600" : "bg-gray-300")} />
              {index < steps.length - 1 && (
                <div className={cn("w-16 h-0.5 ml-2", currentStep > step.id ? "bg-purple-600" : "bg-gray-300")} />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const ServicesStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-900 mb-6">Please Select Services</h2>

      <div className="space-y-4">
        <div>
          <Label htmlFor="treatment" className="text-blue-900 font-semibold">
            Treatment
          </Label>
          <Select value={bookingData.treatment} onValueChange={(value) => updateBookingData("treatment", value)}>
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Select Treatment" />
            </SelectTrigger>
            <SelectContent>
              {treatments.map((treatment) => (
                <SelectItem key={treatment} value={treatment}>
                  {treatment}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="doctor" className="text-blue-900 font-semibold">
            Doctor
          </Label>
          <Select value={bookingData.doctor} onValueChange={(value) => updateBookingData("doctor", value)}>
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Dr. David Martin, MMBS" />
            </SelectTrigger>
            <SelectContent>
              {doctors.map((doctor) => (
                <SelectItem key={doctor} value={doctor}>
                  {doctor}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2 mt-6">
          <Checkbox id="privacy" />
          <Label htmlFor="privacy" className="text-sm text-gray-600">
            By Submitting This Form Are Agreeing To Our Privacy Policy
          </Label>
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={prevStep}>
          Cancel
        </Button>
        <Button
          onClick={nextStep}
          disabled={!bookingData.treatment || !bookingData.doctor}
          className="bg-purple-600 hover:bg-purple-700"
        >
          Next
        </Button>
      </div>
    </div>
  )

  const DateTimeStep = () => (
    <div className="space-y-6">
      <div className="mb-6">
        <p className="text-blue-900 mb-2">Below You Canfind A List Of Available Time Slots For {bookingData.doctor}</p>
        <p className="text-blue-900">Click On Aa Time Proceed With Booking.</p>
      </div>

      <div>
        <Label className="text-blue-900 font-semibold">Appointment</Label>
        <div className="mt-2 p-3 border rounded-md flex items-center justify-between">
          <span className="text-gray-500">Appointment Date</span>
          <CalendarIcon className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" size="sm">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h3 className="font-semibold">April 2025</h3>
            <Button variant="ghost" size="sm">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <Calendar
            mode="single"
            selected={bookingData.date}
            onSelect={(date) => updateBookingData("date", date)}
            className="rounded-md border"
          />
        </div>

        <div>
          <div className="mb-4">
            <p className="text-sm text-gray-600">Today, 16 April 2025</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {timeSlots.map((time) => (
              <Button
                key={time}
                variant={bookingData.time === time ? "default" : "outline"}
                size="sm"
                onClick={() => updateBookingData("time", time)}
                className={bookingData.time === time ? "bg-purple-600 hover:bg-purple-700" : ""}
              >
                {time}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={prevStep}>
          Cancel
        </Button>
        <Button
          onClick={nextStep}
          disabled={!bookingData.date || !bookingData.time}
          className="bg-purple-600 hover:bg-purple-700"
        >
          Next
        </Button>
      </div>
    </div>
  )

  const DetailsStep = () => (
    <div className="space-y-6">
      <div className="mb-6">
        <p className="text-blue-900">
          You Selected A Booking For {bookingData.treatment} By {bookingData.doctor} At {bookingData.time} On{" "}
          {bookingData.date ? formatDate(bookingData.date) : ""}.
        </p>
        <p className="text-blue-900">Please Provide Your Details In The Form Below To Proceed With Booking.</p>
      </div>

      <h2 className="text-2xl font-bold text-blue-900">Patient Information</h2>

      <div className="space-y-4">
        <div>
          <Label htmlFor="fullName" className="text-blue-900 font-semibold">
            Full Name
          </Label>
          <Input
            id="fullName"
            placeholder="Type Your Name"
            value={bookingData.fullName}
            onChange={(e) => updateBookingData("fullName", e.target.value)}
            className="mt-2"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="phone" className="text-blue-900 font-semibold">
              Phone No
            </Label>
            <div className="flex mt-2">
              <div className="flex items-center px-3 border border-r-0 rounded-l-md bg-gray-50">
                <span className="text-blue-900 font-semibold">+088</span>
              </div>
              <Input
                id="phone"
                placeholder="Phone Number"
                value={bookingData.phone}
                onChange={(e) => updateBookingData("phone", e.target.value)}
                className="rounded-l-none"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="email" className="text-blue-900 font-semibold">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Email"
              value={bookingData.email}
              onChange={(e) => updateBookingData("email", e.target.value)}
              className="mt-2"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="note" className="text-blue-900 font-semibold">
            Note
          </Label>
          <Textarea
            id="note"
            placeholder="Say Something..."
            value={bookingData.note}
            onChange={(e) => updateBookingData("note", e.target.value)}
            className="mt-2 min-h-[120px]"
          />
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={prevStep}>
          Back
        </Button>
        <Button
          onClick={nextStep}
          disabled={!bookingData.fullName || !bookingData.phone || !bookingData.email}
          className="bg-purple-600 hover:bg-purple-700"
        >
          Next
        </Button>
      </div>
    </div>
  )

  const PaymentStep = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <p className="text-gray-600">Clinic:</p>
          <p className="font-semibold text-blue-900">Johnson Charles</p>
          <p className="text-gray-600">East 42nd Street Market Place</p>
          <p className="text-gray-600">New York, 10017</p>
        </div>
        <div>
          <p className="text-gray-600">Doctor</p>
          <p className="font-semibold text-blue-900">{bookingData.doctor}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div>
          <p className="text-gray-600">Treatment</p>
          <p className="font-semibold text-blue-900">{bookingData.treatment}</p>
        </div>
        <div>
          <p className="text-gray-600">Date & Time</p>
          <p className="font-semibold text-blue-900">
            {bookingData.time} {bookingData.date?.getDate()} April,
          </p>
        </div>
        <div>
          <p className="text-gray-600">Price</p>
          <p className="font-semibold text-blue-900">$45.50</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-blue-900 mb-4">Payment Method</h2>

      <RadioGroup
        value={bookingData.paymentMethod}
        onValueChange={(value) => updateBookingData("paymentMethod", value)}
        className="flex gap-4 mb-6"
      >
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="stripe" id="stripe" />
          <Label htmlFor="stripe" className="flex items-center gap-2">
            <div className="bg-blue-600 text-white px-3 py-1 rounded text-sm font-semibold">stripe</div>
          </Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="paypal" id="paypal" />
          <Label htmlFor="paypal" className="flex items-center gap-2">
            <div className="bg-blue-500 text-white px-3 py-1 rounded text-sm font-semibold">PayPal</div>
          </Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="offline" id="offline" />
          <Label htmlFor="offline" className="flex items-center gap-2">
            <div className="bg-gray-500 text-white px-3 py-1 rounded text-sm">Offline</div>
          </Label>
        </div>
      </RadioGroup>

      {bookingData.paymentMethod === "stripe" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="cardNumber" className="font-semibold">
                Card Number*
              </Label>
              <Input
                id="cardNumber"
                placeholder="XXXX-467-834-02"
                value={bookingData.cardNumber}
                onChange={(e) => updateBookingData("cardNumber", e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="cardHolder" className="font-semibold">
                Cardholder*
              </Label>
              <Input
                id="cardHolder"
                placeholder="Enter Your Name"
                value={bookingData.cardHolder}
                onChange={(e) => updateBookingData("cardHolder", e.target.value)}
                className="mt-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="expiryMonth" className="font-semibold">
                Expiry Date*
              </Label>
              <Select
                value={bookingData.expiryMonth}
                onValueChange={(value) => updateBookingData("expiryMonth", value)}
              >
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 12 }, (_, i) => (
                    <SelectItem key={i + 1} value={String(i + 1).padStart(2, "0")}>
                      {String(i + 1).padStart(2, "0")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="expiryYear" className="font-semibold">
                &nbsp;
              </Label>
              <Select value={bookingData.expiryYear} onValueChange={(value) => updateBookingData("expiryYear", value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 10 }, (_, i) => (
                    <SelectItem key={2024 + i} value={String(2024 + i)}>
                      {2024 + i}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="cvc" className="font-semibold flex items-center gap-1">
                CVC <Info className="h-4 w-4" />
              </Label>
              <Input
                id="cvc"
                placeholder="XXXX"
                value={bookingData.cvc}
                onChange={(e) => updateBookingData("cvc", e.target.value)}
                className="mt-2"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="saveDetails"
              checked={bookingData.saveDetails}
              onCheckedChange={(checked) => updateBookingData("saveDetails", checked)}
            />
            <Label htmlFor="saveDetails" className="text-sm">
              Save My Details For Future Purchase
            </Label>
          </div>
        </div>
      )}

      <div className="border-t pt-4 space-y-2">
        <div className="flex justify-between">
          <span>Subtotal (1 Visitor)</span>
          <span>$45.50</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Medicine Free</span>
          <span>$5.20</span>
        </div>
        <div className="flex justify-between font-semibold text-lg">
          <span>Total Amount</span>
          <span>$50.70</span>
        </div>
      </div>

      <Button onClick={nextStep} className="w-full bg-purple-600 hover:bg-purple-700 py-3 text-lg font-semibold">
        CONFIRM PAYMENT
      </Button>
    </div>
  )

  const ConfirmationStep = () => {
    const bookingNumber = generateBookingNumber()

    return (
      <div className="space-y-6 text-center">
        <h2 className="text-3xl font-bold text-blue-900">Booking Confirmed!</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div>
            <p className="text-gray-600">Clinic:</p>
            <p className="font-semibold text-blue-900">Johnson Charles</p>
            <p className="text-gray-600">East 42nd Street Market Place</p>
            <p className="text-gray-600">New York, 10017</p>
          </div>
          <div>
            <p className="text-gray-600">Doctor</p>
            <p className="font-semibold text-blue-900">{bookingData.doctor}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div>
            <p className="text-gray-600">Services</p>
            <p className="font-semibold text-blue-900">Visit Doctor</p>
          </div>
          <div>
            <p className="text-gray-600">Date & Time</p>
            <p className="font-semibold text-blue-900">
              {bookingData.time} {bookingData.date?.getDate()} April,
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 mt-8">
          <div className="w-24 h-24 bg-black flex items-center justify-center">
            <div className="text-white text-xs">QR CODE</div>
          </div>
          <div className="text-left">
            <p className="text-gray-600">Booking Number</p>
            <p className="text-2xl font-bold text-blue-900">{bookingNumber}</p>
            <Button variant="link" className="text-purple-600 p-0">
              Download Qr Code
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-blue-900 mb-6">Book Appointment</CardTitle>
          <StepIndicator />
        </CardHeader>
        <CardContent>
          {currentStep === 1 && <ServicesStep />}
          {currentStep === 2 && <DateTimeStep />}
          {currentStep === 3 && <DetailsStep />}
          {currentStep === 4 && <PaymentStep />}
          {currentStep === 5 && <ConfirmationStep />}
        </CardContent>
      </Card>
    </div>
  )
}
