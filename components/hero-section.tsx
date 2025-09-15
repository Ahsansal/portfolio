"use client"

import { motion } from "framer-motion"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-4 text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Ahsan Saleem
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-blue-400 font-medium mb-6"
          >
            Full Stack Developer
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed text-pretty"
          >
            Full Stack Developer with hands-on experience in building scalable, responsive, and user-friendly web
            applications. Skilled in Next.js, React, TypeScript, Tailwind, Supabase, Convex, PostgreSQL, and backend
            technologies. Passionate about writing clean, maintainable code and delivering production-ready features.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Button size="lg">
            <Mail className="w-4 h-4 mr-2" />
            Get In Touch
          </Button>

          <div className="flex items-center gap-4">
            <motion.a
              href="https://github.com/Ahsansal"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-card rounded-full shadow-lg hover:shadow-xl transition-shadow border border-border"
            >
              <Github className="w-5 h-5 text-foreground" />
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/saleemahsan/"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-card rounded-full shadow-lg hover:shadow-xl transition-shadow border border-border"
            >
              <Linkedin className="w-5 h-5 text-primary" />
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="animate-bounce"
        >
          <ArrowDown className="w-6 h-6 text-slate-400 mx-auto" />
        </motion.div>
      </div>
    </section>
  )
}
