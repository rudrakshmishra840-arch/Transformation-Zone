"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Dumbbell, Users, Sparkles, Heart } from "lucide-react"

const features = [
  {
    icon: Dumbbell,
    title: "Premium Equipment",
    description: "State-of-the-art machines and free weights from top brands",
  },
  {
    icon: Users,
    title: "Expert Trainers",
    description: "Certified professionals dedicated to your success",
  },
  {
    icon: Sparkles,
    title: "Hygienic Environment",
    description: "Clean, sanitized facilities maintained to the highest standards",
  },
  {
    icon: Heart,
    title: "Motivating Atmosphere",
    description: "A supportive community that pushes you to achieve more",
  },
]

export function AboutSection() {
  const scrollToConsultation = () => {
    const element = document.querySelector("#consultation")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative h-[500px] rounded-xl overflow-hidden">
              <Image
                src="/images/about-gym.jpg"
                alt="Transformation Zone Gym Interior"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
              <div className="text-4xl font-bold">5+</div>
              <div className="text-sm">Years of Excellence</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              About Us
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              GIVE SHAPE TO <br />
              <span className="text-primary">YOUR BODY</span>
            </h2>
            <p className="text-muted-foreground mb-8 text-lg text-pretty">
              At Transformation Zone, we help you build strength, confidence, and lasting habits. With expert coaches and proven programs, we guide you toward your best shape. Our commitment is to make fitness accessible, enjoyable, and effective for everyone.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="bg-primary/20 p-3 rounded-lg">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              onClick={scrollToConsultation}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
            >
              Explore More
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
