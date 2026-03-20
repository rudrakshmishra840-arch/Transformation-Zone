"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const galleryImages = [
  { src: "/images/gallery-1.jpg", alt: "Modern Gym Interior" },
  { src: "/images/gallery-2.jpg", alt: "Group Fitness Class" },
  { src: "/images/gallery-3.jpg", alt: "Free Weights Section" },
  { src: "/images/gallery-4.jpg", alt: "Yoga & Flexibility Area" },
  { src: "/images/gallery-5.jpg", alt: "Cable Machine Workout" },
  { src: "/images/gallery-6.jpg", alt: "Leg Press Machine" },
]

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            OUR <span className="text-primary">GALLERY</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Take a look at our premium facilities, state-of-the-art equipment, and vibrant fitness community.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image.src)}
              className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-foreground font-medium text-sm bg-primary/80 px-4 py-2 rounded-full">
                  View
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-background/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 bg-secondary rounded-full hover:bg-primary/20 transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6 text-foreground" />
          </button>
          <div className="relative w-full max-w-4xl aspect-video">
            <Image
              src={selectedImage}
              alt="Gallery Image"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  )
}
