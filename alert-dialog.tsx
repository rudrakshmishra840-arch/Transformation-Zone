"use client"

import Image from "next/image"
import { Instagram, Linkedin } from "lucide-react"

const trainers = [
  {
    name: "Vikram Singh",
    role: "Head Trainer",
    specialization: "Strength & Conditioning",
    image: "/images/trainer-1.jpg",
    experience: "8+ Years",
  },
  {
    name: "Neha Gupta",
    role: "Fitness Coach",
    specialization: "Weight Loss & HIIT",
    image: "/images/trainer-2.jpg",
    experience: "6+ Years",
  },
  {
    name: "Arjun Patel",
    role: "Personal Trainer",
    specialization: "Muscle Building",
    image: "/images/trainer-3.jpg",
    experience: "5+ Years",
  },
]

const stats = [
  { label: "Fitness Training", value: 95 },
  { label: "Cardio Training", value: 85 },
  { label: "Body Building", value: 90 },
]

export function TrainersSection() {
  return (
    <section id="trainers" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              Our Team
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              GET STRONGER AND FITTER WITH OUR{" "}
              <span className="text-primary">EXPERIENCED TRAINERS</span>
            </h2>
            <p className="text-muted-foreground mb-8 text-lg text-pretty">
              Build strength and confidence with support from our expert trainers who dedicate 100% to your success. Our certified professionals bring years of experience to help you achieve your fitness goals.
            </p>

            {/* Progress Bars */}
            <div className="space-y-6">
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="text-foreground font-medium">{stat.label}</span>
                    <span className="text-primary font-semibold">{stat.value}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-1000"
                      style={{ width: `${stat.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trainers Grid */}
          <div className="grid gap-6">
            {trainers.map((trainer, index) => (
              <div
                key={index}
                className="flex items-center gap-6 bg-secondary/30 rounded-xl p-4 border border-border hover:border-primary/50 transition-colors"
              >
                {/* Image */}
                <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-foreground">{trainer.name}</h4>
                  <p className="text-primary text-sm font-medium">{trainer.role}</p>
                  <p className="text-muted-foreground text-sm">{trainer.specialization}</p>
                  <p className="text-muted-foreground text-xs mt-1">{trainer.experience} Experience</p>
                </div>

                {/* Social Icons */}
                <div className="flex gap-2">
                  <button className="p-2 bg-secondary rounded-lg hover:bg-primary/20 transition-colors" aria-label="Instagram">
                    <Instagram className="h-4 w-4 text-muted-foreground hover:text-primary" />
                  </button>
                  <button className="p-2 bg-secondary rounded-lg hover:bg-primary/20 transition-colors" aria-label="LinkedIn">
                    <Linkedin className="h-4 w-4 text-muted-foreground hover:text-primary" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
