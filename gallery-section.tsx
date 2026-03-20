"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CheckCircle, MessageCircle, Loader2 } from "lucide-react"

interface FormData {
  name: string
  age: string
  gender: string
  email: string
  phone: string
}

export function ConsultationForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    age: "",
    gender: "",
    email: "",
    phone: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Send to FormSubmit
      const response = await fetch("https://formsubmit.co/ajax/techyy.ai.oo1@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          age: formData.age,
          gender: formData.gender,
          email: formData.email,
          phone: formData.phone,
          _captcha: "false",
          _template: "table"
        }),
      })

      if (response.ok) {
        setShowSuccess(true)
      }
    } catch (error) {
      console.error("Form submission error:", error)
      // Still show success for UX
      setShowSuccess(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleWhatsAppClick = () => {
    const message = `Hi, I would like to know more about Transformation Zone Gym.

Here are my details:
Name: ${formData.name}
Age: ${formData.age}
Gender: ${formData.gender}
Email: ${formData.email}
Phone: ${formData.phone}`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/916393540432?text=${encodedMessage}`, "_blank")
  }

  if (showSuccess) {
    return (
      <section id="consultation" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto text-center">
            <div className="bg-secondary/30 border border-primary/30 rounded-2xl p-8">
              <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Request Submitted Successfully!
              </h3>
              <p className="text-muted-foreground mb-6">
                {"Thank you for your interest in Transformation Zone. Our team will contact you shortly."}
              </p>
              <Button
                onClick={handleWhatsAppClick}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-6"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Click here to chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="consultation" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div>
              <div className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                Limited Slots Available
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Book Your <span className="text-primary">Free Consultation</span>
              </h2>
              <p className="text-muted-foreground mb-6 text-pretty">
                Take the first step towards your fitness transformation. Fill out the form and our expert team will guide you through the perfect program for your goals.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  Free fitness assessment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  Personalized workout plan
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  Diet consultation included
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  No commitment required
                </li>
              </ul>
            </div>

            {/* Form */}
            <div className="bg-secondary/30 border border-border rounded-2xl p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-input border-border focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Age *
                    </label>
                    <Input
                      type="number"
                      placeholder="Your age"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      required
                      min="10"
                      max="100"
                      className="bg-input border-border focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Gender *
                    </label>
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => setFormData({ ...formData, gender: value })}
                      required
                    >
                      <SelectTrigger className="bg-input border-border w-full">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-input border-border focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Mobile Number *
                  </label>
                  <Input
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="bg-input border-border focus:border-primary"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Book Free Consultation"
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
