import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AboutPage() {
  const doctors = [
    {
      name: "Dr. Mrinalini Singh",
      specialty: "Cardiologist",
      bio: "Dr. Mrinalini Singh is a board-certified cardiologist with over 15 years of experience. She specializes in preventive cardiology and heart disease management.",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Dr. Bhagwat",
      specialty: "General Physician",
      bio: "Dr. Bhagwat is an experienced general physician who has been with MedShrine since its founding. He is known for his compassionate approach to patient care.",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Dr. Abhyansh",
      specialty: "Pediatrician",
      bio: "Dr. Abhyansh is a dedicated pediatrician who specializes in child development and pediatric care. He is passionate about ensuring the health and well-being of children.",
      image: "/placeholder.svg?height=300&width=300",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">About MedShrine</h1>
            <p className="mt-4 text-gray-600 md:text-lg">
              Learn about our history, mission, and the dedicated team behind MedShrine.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Our Story</h2>
              <p className="mt-4 text-gray-600">
                MedShrine was founded in 2005 with a vision to provide accessible, high-quality healthcare to the
                community of Bhandup and surrounding areas. What started as a small clinic has now grown into a
                comprehensive medical facility offering a wide range of services.
              </p>
              <p className="mt-4 text-gray-600">
                Over the years, we have remained committed to our founding principles of compassion, excellence, and
                patient-centered care. Our team of dedicated healthcare professionals works tirelessly to ensure that
                every patient receives the best possible care.
              </p>
              <p className="mt-4 text-gray-600">
                Today, MedShrine is recognized as one of the leading healthcare providers in the region, known for its
                state-of-the-art facilities, expert medical team, and compassionate approach to patient care.
              </p>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="MedShrine Hospital Building"
                width={600}
                height={500}
                className="rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission and Values */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">Our Mission & Values</h2>
            <p className="mt-4 text-gray-600">
              At MedShrine, we are guided by a clear mission and a set of core values that define who we are and how we
              serve our patients.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  To provide accessible, high-quality healthcare services with compassion and respect for all patients,
                  regardless of their background or circumstances.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  To be the healthcare provider of choice in our community, known for excellence in medical care,
                  innovation, and patient satisfaction.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Our Values</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  <li>• Excellence in all aspects of care</li>
                  <li>• Compassion and empathy for our patients</li>
                  <li>• Integrity and ethical practice</li>
                  <li>• Respect for diversity and inclusion</li>
                  <li>• Continuous learning and improvement</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Meet Our Doctors */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">Meet Our Doctors</h2>
            <p className="mt-4 text-gray-600">
              Our team of experienced and dedicated doctors is committed to providing you with the highest quality of
              care.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {doctors.map((doctor, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="aspect-square relative">
                  <Image src={doctor.image || "/placeholder.svg"} alt={doctor.name} fill className="object-cover" />
                </div>
                <CardHeader>
                  <CardTitle>{doctor.name}</CardTitle>
                  <CardDescription>{doctor.specialty}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{doctor.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Facilities */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">Our Facilities</h2>
            <p className="mt-4 text-gray-600">
              MedShrine is equipped with state-of-the-art facilities to provide comprehensive healthcare services.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Modern Consultation Rooms",
                description: "Spacious and comfortable rooms for private consultations with our doctors.",
              },
              {
                title: "Advanced Diagnostic Equipment",
                description: "Latest technology for accurate diagnosis and monitoring of health conditions.",
              },
              {
                title: "Well-Stocked Pharmacy",
                description: "Convenient access to prescribed medications right within our facility.",
              },
              {
                title: "Comfortable Waiting Areas",
                description: "Relaxing spaces designed with patient comfort in mind.",
              },
              {
                title: "Specialized Treatment Rooms",
                description: "Dedicated spaces for various medical procedures and treatments.",
              },
              {
                title: "Child-Friendly Areas",
                description: "Special spaces designed to make our younger patients feel comfortable and at ease.",
              },
            ].map((facility, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{facility.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{facility.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">Ready to Experience Our Care?</h2>
            <p className="mt-4 text-gray-600">Schedule an appointment with one of our experienced doctors today.</p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/contact">Book an Appointment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
