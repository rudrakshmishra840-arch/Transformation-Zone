"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const categories = ["Classes", "Flexibility", "Cardio", "HIIT", "Bodybuilding", "CrossFit"]

const schedule = {
  Monday: ["6:00am - 8:00am", "9:00am - 2:00pm", "", "4:00pm - 6:00pm", "6:00pm - 8:00pm", "8:00pm - 10:00pm"],
  Tuesday: ["", "10:00am - 12:00pm", "2:00pm - 4:00pm", "", "6:00pm - 8:00pm", ""],
  Wednesday: ["6:00am - 8:00am", "", "10:00am - 2:00pm", "", "6:00pm - 8:00pm", "8:00pm - 10:00pm"],
  Thursday: ["6:00am - 8:00am", "8:00am - 10:00am", "", "4:00pm - 6:00pm", "", "8:00pm - 10:00pm"],
  Friday: ["6:00am - 8:00am", "", "10:00am - 2:00pm", "", "6:00pm - 8:00pm", ""],
  Saturday: ["8:00am - 10:00am", "10:00am - 12:00pm", "2:00pm - 4:00pm", "4:00pm - 6:00pm", "", ""],
}

type DayKey = keyof typeof schedule

export function ScheduleSection() {
  const [activeCategory, setActiveCategory] = useState("Classes")

  return (
    <section id="schedule" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            OUR <span className="text-primary">SCHEDULE</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Plan your week with our comprehensive class schedule. Something for everyone, every day.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-4 py-2 rounded-full font-medium transition-all",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Schedule Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="border border-border bg-secondary/50 p-4 text-left text-foreground font-semibold">
                  Day
                </th>
                {categories.map((category, index) => (
                  <th
                    key={index}
                    className={cn(
                      "border border-border p-4 text-center text-sm font-medium",
                      activeCategory === category ? "bg-primary/20 text-primary" : "bg-secondary/50 text-muted-foreground"
                    )}
                  >
                    {category}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(Object.keys(schedule) as DayKey[]).map((day) => (
                <tr key={day} className="hover:bg-secondary/20 transition-colors">
                  <td className="border border-border p-4 font-semibold text-primary">
                    {day}
                  </td>
                  {schedule[day].map((time, index) => (
                    <td
                      key={index}
                      className={cn(
                        "border border-border p-4 text-center text-sm",
                        time ? "text-foreground" : "text-muted-foreground/50",
                        activeCategory === categories[index] && time ? "bg-primary/10" : ""
                      )}
                    >
                      {time || "-"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Timings Info */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-4 bg-card border border-border rounded-lg p-4">
            <div className="text-left">
              <p className="text-foreground font-semibold">Opening Hours</p>
              <p className="text-muted-foreground text-sm">Monday - Saturday: 6:00 AM - 10:30 PM</p>
              <p className="text-primary text-sm">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
