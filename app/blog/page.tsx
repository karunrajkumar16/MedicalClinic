import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "Understanding Heart Health: Tips for a Healthy Heart",
      excerpt:
        "Learn about the importance of heart health and simple lifestyle changes that can help keep your heart strong and healthy.",
      author: "Dr. Mrinalini Singh",
      date: "April 15, 2023",
      image: "/placeholder.svg?height=300&width=600",
    },
    {
      id: 2,
      title: "Common Childhood Illnesses and How to Manage Them",
      excerpt:
        "A guide for parents on recognizing and managing common childhood illnesses, from colds and flu to ear infections.",
      author: "Dr. Abhyansh",
      date: "March 22, 2023",
      image: "/placeholder.svg?height=300&width=600",
    },
    {
      id: 3,
      title: "The Importance of Regular Health Check-ups",
      excerpt:
        "Why regular health check-ups are crucial for early detection and prevention of diseases, especially as you age.",
      author: "Dr. Bhagwat",
      date: "February 10, 2023",
      image: "/placeholder.svg?height=300&width=600",
    },
    {
      id: 4,
      title: "Managing Stress in Today's Fast-Paced World",
      excerpt:
        "Practical strategies for managing stress and maintaining mental well-being in our increasingly busy lives.",
      author: "Dr. Mrinalini Singh",
      date: "January 5, 2023",
      image: "/placeholder.svg?height=300&width=600",
    },
    {
      id: 5,
      title: "Nutrition Basics: Building a Balanced Diet",
      excerpt:
        "Understanding the fundamentals of nutrition and how to create a balanced diet that supports your overall health.",
      author: "Dr. Bhagwat",
      date: "December 12, 2022",
      image: "/placeholder.svg?height=300&width=600",
    },
    {
      id: 6,
      title: "Vaccines: Separating Fact from Fiction",
      excerpt:
        "An evidence-based look at vaccines, addressing common misconceptions and explaining their importance for public health.",
      author: "Dr. Abhyansh",
      date: "November 8, 2022",
      image: "/placeholder.svg?height=300&width=600",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Our Blog</h1>
            <p className="mt-4 text-gray-600 md:text-lg">Health insights and medical advice from our expert doctors.</p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden flex flex-col">
                <div className="relative h-48">
                  <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                </div>
                <CardHeader>
                  <CardTitle>{post.title}</CardTitle>
                  <CardDescription>
                    By {post.author} | {post.date}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-gray-600">{post.excerpt}</p>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="outline">
                    <Link href={`/blog/${post.id}`}>Read More</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Subscribe to Our Newsletter</h2>
            <p className="mt-4 text-white/90">
              Stay updated with the latest health tips, news, and updates from our doctors.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <input type="email" placeholder="Enter your email" className="rounded-md px-4 py-2 w-full sm:w-auto" />
              <Button variant="secondary">Subscribe</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Health Resources */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">Health Resources</h2>
            <p className="mt-4 text-gray-600">
              Explore our collection of health resources to help you make informed decisions about your health.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Health Guides",
                description:
                  "Comprehensive guides on various health topics, from managing chronic conditions to preventive care.",
              },
              {
                title: "Video Library",
                description:
                  "Educational videos featuring our doctors discussing important health topics and answering common questions.",
              },
              {
                title: "Research Articles",
                description: "Access to the latest research and medical studies in an easy-to-understand format.",
              },
            ].map((resource, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{resource.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{resource.description}</p>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="outline">
                    <Link href="#">Explore</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
