"use client"

import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Rahul Sharma",
    text: "Lost 15kg in 3 months! The trainers here are amazing and very supportive.",
    rating: 5,
  },
  {
    name: "Priya Singh",
    text: "Best gym in Lucknow. Clean, hygienic, and has all the latest equipment.",
    rating: 5,
  },
  {
    name: "Amit Verma",
    text: "The personal training program completely transformed my fitness journey.",
    rating: 5,
  },
]

export function TrustSection() {
  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        {/* Rating Badge */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
          <div className="flex items-center gap-3 bg-secondary/50 rounded-full px-6 py-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-foreground font-semibold">4.8 Rating</span>
            <span className="text-muted-foreground">(300+ Reviews)</span>
          </div>
          <div className="h-8 w-px bg-border hidden md:block" />
          <p className="text-muted-foreground text-center md:text-left">
            Trusted by 500+ members across Lucknow
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-secondary/30 rounded-lg p-6 border border-border hover:border-primary/50 transition-colors"
            >
              <Quote className="h-8 w-8 text-primary/30 mb-4" />
              <p className="text-foreground mb-4 text-pretty">{`"${testimonial.text}"`}</p>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">{testimonial.name}</span>
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
