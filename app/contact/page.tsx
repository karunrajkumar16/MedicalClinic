"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, MapPin, Mail, Phone } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export default function ContactPage() {
  const [date, setDate] = useState<Date>()
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    doctor: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleRadioChange = (value: string) => {
    setFormData((prev) => ({ ...prev, doctor: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, you would send this data to your backend
    console.log({
      ...formData,
      appointmentDate: date,
    })
    // Show success message or redirect
    alert("Appointment booked successfully!")
    setOpen(false)
  }

  return (
    <div className="flex flex-col">

      {/* Contact Information */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Get in Touch</h2>
              <p className="mt-4 text-gray-600">
                Have questions or need to schedule an appointment? Contact us using the information below or book an
                appointment online.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-primary mr-3 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Address</h3>
                    <p className="mt-1 text-gray-600">
                      Unit 1, Ground Floor, Bhagwat Building, Baburao Paranjape Marg, near Ganesh Mandir, Datar Colony,
                      Bhandup East, Mumbai, Maharashtra 400042
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-primary mr-3 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Phone</h3>
                    <p className="mt-1 text-gray-600">+91 9876543210</p>
                    <p className="text-gray-600">+91 9876543211</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-primary mr-3 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Email</h3>
                    <p className="mt-1 text-gray-600">info@medshrine.com</p>
                    <p className="text-gray-600">appointments@medshrine.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-xl font-bold">Working Hours</h3>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Monday - Friday</span>
                    <span className="text-gray-600">8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Saturday</span>
                    <span className="text-gray-600">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Sunday</span>
                    <span className="text-gray-600">10:00 AM - 4:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
            <div className="h-[400px] rounded-lg overflow-hidden">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.693524259514!2d72.93977187479899!3d19.121894351647356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b908879eb6f1%3A0x8b93fcfa64cc73db!2sDatar%20Colony%2C%20Bhandup%20East%2C%20Mumbai%2C%20Maharashtra%20400042!5e0!3m2!1sen!2sin!4v1714321530819!5m2!1sen!2sin"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
              </div>

              <div className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Book an Appointment</CardTitle>
                    <CardDescription>
                      Fill out the form to schedule an appointment with one of our doctors.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Dialog open={open} onOpenChange={setOpen}>
                      <DialogTrigger asChild>
                        <Button className="w-full">Book Appointment</Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Book an Appointment</DialogTitle>
                          <DialogDescription>
                            Fill in your details to schedule an appointment with one of our doctors.
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Appointment Date</Label>
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !date && "text-muted-foreground",
                                  )}
                                >
                                  <CalendarIcon className="mr-2 h-4 w-4" />
                                  {date ? format(date, "PPP") : "Select a date"}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0">
                                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                              </PopoverContent>
                            </Popover>
                          </div>
                          <div className="space-y-2">
                            <Label>Select Doctor</Label>
                            <RadioGroup
                              value={formData.doctor}
                              onValueChange={handleRadioChange}
                              className="flex flex-col space-y-1"
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Dr. Mrinalini Singh" id="dr-singh" />
                                <Label htmlFor="dr-singh">Dr. Mrinalini Singh</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Dr. Bhagwat" id="dr-bhagwat" />
                                <Label htmlFor="dr-bhagwat">Dr. Bhagwat</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Abhyansh" id="dr-abhyansh" />
                                <Label htmlFor="dr-abhyansh">Dr. Abhyansh</Label>
                              </div>
                            </RadioGroup>
                          </div>
                          <DialogFooter>
                            <Button type="submit">Book Appointment</Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">Frequently Asked Questions</h2>
            <p className="mt-4 text-gray-600">Find answers to common questions about our services and appointments.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                question: "How do I schedule an appointment?",
                answer:
                  "You can schedule an appointment by calling our office, using our online booking system, or visiting us in person.",
              },
              {
                question: "What insurance plans do you accept?",
                answer:
                  "We accept most major insurance plans. Please contact our office for specific information about your insurance coverage.",
              },
              {
                question: "What should I bring to my first appointment?",
                answer:
                  "Please bring your ID, insurance card, a list of current medications, and any relevant medical records or test results.",
              },
              {
                question: "How early should I arrive for my appointment?",
                answer:
                  "We recommend arriving 15 minutes before your scheduled appointment time to complete any necessary paperwork.",
              },
              {
                question: "Do you offer telehealth services?",
                answer:
                  "Yes, we offer telehealth services for certain types of appointments. Please call our office to determine if your visit is eligible for telehealth.",
              },
              {
                question: "What is your cancellation policy?",
                answer:
                  "We request that you notify us at least 24 hours in advance if you need to cancel or reschedule your appointment.",
              },
            ].map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
