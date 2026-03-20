"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const programs = [
  {
    title: "Strength Training",
    description: "Build muscle, increase power, and transform your physique with our comprehensive strength programs.",
    image: "/images/strength-training.jpg",
  },
  {
    title: "Personal Training",
    description: "One-on-one coaching tailored to your unique goals, schedule, and fitness level.",
    image: "/images/personal-training.jpg",
  },
  {
    title: "Weight Loss",
    description: "High-intensity interval training that burns calories and builds endurance in record time.",
    image: "/images/weight-loss.jpg",
  },
  {
    title: "Muscle Gain",
    description: "Specialized programs designed to maximize muscle growth and body transformation.",
    image: "/images/muscle-gain.jpg",
  },
]

export function ProgramsSection() {
  const scrollToConsultation = () => {
    const element = document.querySelector("#consultation")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="programs" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            OUR <span className="text-primary">PROGRAMS</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover the perfect program to match your goals and fitness level. Our expert trainers will guide you every step of the way.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {programs.map((program, index) => (
            <button
              key={index}
              onClick={scrollToConsultation}
              className="group relative h-72 md:h-80 rounded-xl overflow-hidden cursor-pointer text-left"
            >
              {/* Background Image */}
              <Image
                src={program.image}
                alt={program.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                      {program.title}
                    </h3>
                    <p className="text-muted-foreground text-sm md:text-base line-clamp-2 max-w-sm">
                      {program.description}
                    </p>
                  </div>
                  <div className="bg-primary rounded-full p-3 group-hover:scale-110 transition-transform">
                    <ArrowUpRight className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>
              </div>

              {/* Orange Accent */}
              <div className="absolute top-4 left-4">
                <div className="w-12 h-1 bg-primary" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
