"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="py-20 px-6 bg-slate-900">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">Let's Work Together</h2>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h3 className="text-xl font-bold text-white mb-6">Get In Touch</h3>

              <p className="text-slate-300 leading-relaxed mb-8">
                I'm always interested in new opportunities and exciting projects. Whether you have a question or just
                want to say hi, feel free to reach out!
              </p>

              <div className="space-y-4">
                <motion.a
                  href="mailto:ahsansaleem773@gmail.com"
                  whileHover={{ x: 5 }}
                  className="flex items-center text-slate-300 hover:text-blue-400 transition-colors"
                >
                  <Mail className="w-5 h-5 mr-3 text-blue-400" />
                  ahsansaleem773@gmail.com
                </motion.a>

                <motion.a
                  href="tel:03415222535"
                  whileHover={{ x: 5 }}
                  className="flex items-center text-slate-300 hover:text-blue-400 transition-colors"
                >
                  <Phone className="w-5 h-5 mr-3 text-blue-400" />
                  03415222535
                </motion.a>

                <motion.div whileHover={{ x: 5 }} className="flex items-center text-slate-300">
                  <MapPin className="w-5 h-5 mr-3 text-blue-400" />
                  CB-30/4 Gulshan Colony, Wah Cantt
                </motion.div>
              </div>

              <div className="flex gap-4 mt-8">
                <motion.a
                  href="https://github.com/Ahsansal"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors border border-slate-700"
                >
                  <Github className="w-5 h-5 text-slate-300" />
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/saleemahsan/"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 bg-blue-900/50 rounded-full hover:bg-blue-800/50 transition-colors border border-blue-800"
                >
                  <Linkedin className="w-5 h-5 text-blue-400" />
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white"
            >
              <h3 className="text-xl font-bold mb-6">Ready to Start a Project?</h3>

              <p className="text-blue-100 leading-relaxed mb-6">
                I'm currently available for freelance work and full-time opportunities. Let's discuss how we can bring
                your ideas to life!
              </p>

              <Button size="lg" className="w-full bg-white text-blue-600 hover:bg-blue-50">
                <Mail className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
