import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarDays, Clock, HeartPulse, Stethoscope, Users, Phone } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-white">
        <div className="container flex flex-col items-center justify-center py-16 md:py-24 lg:flex-row lg:gap-12">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:w-1/2">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Your Health Is Our <span className="text-primary">Priority</span>
            </h1>
            <p className="mt-4 max-w-md text-gray-600 md:text-lg">
              MedShrine provides comprehensive healthcare services with a focus on patient comfort and well-being.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/contact">Contact Us</Link>
              </Button> 
            </div>
          </div>
          <div className="mt-12 lg:mt-0 lg:w-1/2">
            <Image
              src="/igx/ChatGPT Image Apr 27, 2025, 11_26_20 PM.png"
              alt="Medical professionals"
              width={600}
              height={500}
              className="rounded-lg object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">About MedShrine</h2>
            <p className="mt-4 text-gray-600">
              MedShrine is a state-of-the-art medical facility dedicated to providing exceptional healthcare services to
              our community.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center">
                  <HeartPulse className="mr-2 h-5 w-5 text-primary" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  To provide accessible, high-quality healthcare services with compassion and respect for all patients.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center">
                  <Stethoscope className="mr-2 h-5 w-5 text-primary" />
                  Expert Care
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Our team of experienced doctors and medical professionals are committed to your health and well-being.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center">
                  <Users className="mr-2 h-5 w-5 text-primary" />
                  Patient-Centered
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We believe in a patient-centered approach, ensuring personalized care for each individual.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline">
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Services</h2>
            <p className="mt-4 text-gray-600">
              We offer a wide range of medical services to meet your healthcare needs.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "General Medicine",
                description:
                  "Comprehensive medical care for adults, including diagnosis and treatment of various diseases.",
              },
              {
                title: "Pediatric Care",
                description: "Specialized healthcare for infants, children, and adolescents.",
              },
              {
                title: "Cardiology",
                description: "Diagnosis and treatment of heart diseases and related conditions.",
              },
              {
                title: "Orthopedics",
                description:
                  "Treatment of musculoskeletal system including bones, joints, ligaments, tendons, and muscles.",
              },
              {
                title: "Gynecology",
                description: "Healthcare services specifically for women and their reproductive health.",
              },
              {
                title: "Dermatology",
                description: "Diagnosis and treatment of skin, hair, and nail conditions.",
              },
            ].map((service, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to Schedule Your Visit?</h2>
            <p className="mt-4 text-white/90">
              Our team of medical professionals is ready to provide you with the best care possible.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild variant="secondary" size="lg">
                <Link href="/contact">
                  <Phone className="mr-2 h-5 w-5" />
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What Our Patients Say</h2>
            <p className="mt-4 text-gray-600">
              Don't just take our word for it. Here's what our patients have to say about their experience at MedShrine.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Priya Sharma",
                quote:
                  "The doctors at MedShrine are incredibly knowledgeable and caring. I always feel well taken care of during my visits.",
              },
              {
                name: "Rajesh Kumar",
                quote:
                  "I've been a patient at MedShrine for years, and I'm always impressed by their professionalism and the quality of care they provide.",
              },
              {
                name: "Ananya Patel",
                quote:
                  "The staff is friendly and the facility is clean and modern. I highly recommend MedShrine to anyone looking for quality healthcare.",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="bg-gray-50">
                <CardContent className="pt-6">
                  <p className="text-gray-600 italic">"{testimonial.quote}"</p>
                  <p className="mt-4 font-medium">- {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
