"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-20 px-6 bg-slate-900">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">About Me</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <div className="bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-700">
                <p className="text-slate-300 leading-relaxed mb-6">
                  Frontend Developer with practical experience in building scalable, responsive, and user-friendly
                  applications. Skilled in React, TypeScript, Tailwind, and modern frontend tooling with strong
                  understanding of frontend–backend integration and databases.
                </p>

                <p className="text-slate-300 leading-relaxed">
                  Passionate about clean, maintainable code, collaboration, and continuous learning. I enjoy creating
                  exceptional user experiences and staying up-to-date with the latest technologies and best practices.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
                <h3 className="text-xl font-semibold mb-4">Education</h3>
                <div>
                  <p className="font-medium">Bachelor's in Computer Science</p>
                  <p className="text-blue-100">PMAS Arid Agriculture University</p>
                  <p className="text-blue-200 text-sm">2020 – 2024</p>
                </div>
              </div>

              <div className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700">
                <h3 className="text-lg font-semibold text-white mb-3">Contact Info</h3>
                <div className="space-y-2 text-slate-300">
                  <p>📧 ahsansaleem773@gmail.com</p>
                  <p>📱 03415222535</p>
                  <p>📍 Gulshan Colony, Wah Cantt</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
