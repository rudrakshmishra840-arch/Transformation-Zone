"use client"

import { MapPin, Phone, Clock, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            CONTACT <span className="text-primary">US</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {"Visit us at our location or get in touch. We're here to help you start your fitness journey."}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            {/* Address */}
            <div className="flex items-start gap-4 bg-card border border-border rounded-xl p-6">
              <div className="bg-primary/20 p-3 rounded-lg">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Our Location</h4>
                <p className="text-muted-foreground">
                  VIP Rd, Geetapalli, Ramprasad Bismil Nagar, Alambagh, Lucknow, Uttar Pradesh 226005
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4 bg-card border border-border rounded-xl p-6">
              <div className="bg-primary/20 p-3 rounded-lg">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Phone Number</h4>
                <p className="text-muted-foreground">+91 63935 40432</p>
              </div>
            </div>

            {/* Timings */}
            <div className="flex items-start gap-4 bg-card border border-border rounded-xl p-6">
              <div className="bg-primary/20 p-3 rounded-lg">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Opening Hours</h4>
                <p className="text-muted-foreground">Monday - Saturday: 6:00 AM - 10:30 PM</p>
                <p className="text-primary">Sunday: Closed</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                <a href="tel:+916393540432">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
              <Button
                asChild
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold"
              >
                <a
                  href="https://wa.me/916393540432"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Google Map */}
          <div className="h-[400px] lg:h-full min-h-[400px] rounded-xl overflow-hidden border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.6825474896847!2d80.91195!3d26.82845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd119b4c8b2d%3A0x9c4c9c9c9c9c9c9c!2sVIP%20Rd%2C%20Geetapalli%2C%20Ramprasad%20Bismil%20Nagar%2C%20Alambagh%2C%20Lucknow%2C%20Uttar%20Pradesh%20226005!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Transformation Zone Location"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
