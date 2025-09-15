"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: "Frontend Technologies",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Zustand",
        "Zod",
        "TanStack Query",
      ],
    },
    {
      title: "Backend & Database",
      skills: [
        "Node.js",
        "Express",
        "Supabase",
        "Convex",
        "PostgreSQL",
        "MongoDB",
        "REST APIs",
        "Firebase",
      ],
    },
    {
      title: "Tools & Workflow",
      skills: ["Git", "GitHub", "Agile/Scrum", "ESLint", "Jest"],
    },
    {
      title: "Other",
      skills: ["Clean Code", "API Integration", "Scalable Full-Stack Development"],
    },
    {
      title: "Languages",
      skills: ["English", "Urdu"],
    },
  ]

  return (
    <section id="skills" className="py-20 px-6 bg-slate-800">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
            Skills & Technologies
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="bg-slate-900 rounded-2xl p-6 shadow-lg border border-slate-700"
              >
                <h3 className="text-lg font-bold text-white mb-4">{category.title}</h3>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                      transition={{ delay: index * 0.1 + i * 0.05, duration: 0.5 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-medium cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
