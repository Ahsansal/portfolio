"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Building, Calendar } from "lucide-react"

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const experiences = [
    {
      title: "Frontend Developer",
      company: "Engima Software Solution",
      location: "Islamabad, Pakistan",
      period: "04/2025 – Present",
      description: [
        "Built and maintained a Learning Management System (LMS) using Next.js, React, and TypeScript",
        "Developed dynamic, responsive, and accessible UIs with Tailwind CSS",
        "Integrated APIs for video streaming, assessment engines, and SCORM content",
        "Worked with Supabase for real-time data and secure course delivery",
        "Improved application performance, SEO, and accessibility",
      ],
    },
    {
      title: "Junior Frontend Developer",
      company: "Whetstones Technologies",
      location: "Lahore, Pakistan",
      period: "09/2023 – 06/2024",
      description: [
        "Developed responsive web applications with Next.js, React.js, TypeScript, and Tailwind",
        "Integrated REST APIs for real-time data handling and enhanced app functionality",
        "Conducted code reviews and maintained Git/GitHub workflows",
        "Collaborated with cross-functional teams in Agile sprints",
        "Researched and adopted emerging frontend technologies",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 px-6 bg-slate-800">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">Work Experience</h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="bg-slate-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-slate-700"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                    <div className="flex items-center text-blue-400 mb-2">
                      <Building className="w-4 h-4 mr-2" />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                    <p className="text-slate-400 text-sm">{exp.location}</p>
                  </div>

                  <div className="flex items-center text-slate-400 mt-2 md:mt-0">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="text-sm font-medium">{exp.period}</span>
                  </div>
                </div>

                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-slate-300 flex items-start">
                      <span className="text-blue-400 mr-3 mt-2">•</span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
