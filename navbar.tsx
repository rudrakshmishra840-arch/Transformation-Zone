"use client"

import Link from "next/link"
import { Dumbbell, Instagram, Facebook, Youtube, MapPin, Phone, Mail } from "lucide-react"

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Programs", href: "#programs" },
  { name: "About Us", href: "#about" },
  { name: "Schedule", href: "#schedule" },
  { name: "Trainers", href: "#trainers" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
]

const services = [
  "Strength Training",
  "Personal Training",
  "Weight Loss",
  "Muscle Gain",
  "Cardio Training",
  "CrossFit",
]

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="#home" className="flex items-center gap-2 text-xl font-bold mb-4">
              <Dumbbell className="h-7 w-7 text-primary" />
              <span className="text-foreground">
                TRANSFORMATION<span className="text-primary"> ZONE</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm mb-4 text-pretty">
              {"Lucknow's fastest growing gym with expert trainers, premium equipment & real results. Transform your body, build your confidence."}
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 bg-secondary rounded-lg hover:bg-primary/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary" />
              </a>
              <a
                href="#"
                className="p-2 bg-secondary rounded-lg hover:bg-primary/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary" />
              </a>
              <a
                href="#"
                className="p-2 bg-secondary rounded-lg hover:bg-primary/20 transition-colors"
                aria-label="Youtube"
              >
                <Youtube className="h-5 w-5 text-muted-foreground hover:text-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-muted-foreground text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm">
                  VIP Rd, Geetapalli, Alambagh, Lucknow, UP 226005
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="tel:+916393540432"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  +91 63935 40432
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:info@transformationzone.in"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  info@transformationzone.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Transformation Zone. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
