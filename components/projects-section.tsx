"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "Learning Management System",
      company: "Engima Software Solutions",
      description:
        "Developed interactive course management modules with real-time data integration using Supabase. Focused on scalability, accessibility, and data security.",
      technologies: ["Next.js", "Supabase", "JavaScript", "REST APIs"],
      image: "/lms-dashboard.png",
    },
    {
      title: "Recruitment Portal",
      company: "Whetstones Technologies",
      description:
        "Developed a dynamic recruitment system for job postings & interviews with real-time updates and responsive UI design.",
      technologies: ["React.js", "Next.js", "REST APIs", "Git"],
      image: "/recruitment-portal-interface.jpg",
    },
    {
      title: "Eblal - Digital Prescriptions",
      company: "Whetstones Technologies",
      description:
        "Built a platform for doctors to create and manage digital prescriptions with real-time medical data integration.",
      technologies: ["React.js", "Next.js", "JavaScript"],
      image: "/medical-prescription-app-interface.jpg",
    },
    {
      title: "Mobile Freelancing Platform",
      company: "Final Year Project",
      description:
        "Developed an Android-based freelancing platform connecting clients and freelancers with real-time messaging and job management.",
      technologies: ["Java", "XML", "Firebase", "Android Studio"],
      image: "/mobile-freelancing-app-interface.jpg",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ y: -5 }}
                className="bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-700"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                <div className="p-6">
                  <div className="mb-3">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {project.title}
                    </h3>
                    <p className="text-blue-400 text-sm font-medium">
                      {project.company}
                    </p>
                  </div>

                  <p className="text-slate-300 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-blue-900/50 text-blue-300 rounded-full text-sm font-medium border border-blue-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
