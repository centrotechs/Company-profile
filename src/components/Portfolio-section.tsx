"use client"

import * as React from "react"
import { motion, Variants } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Sparkles } from "lucide-react"
import Image from "next/image"

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = React.useState("all")

  // Project categories
  const categories = [
    { id: "all", label: "All Projects" },
    { id: "web", label: "Web Apps" },
    { id: "mobile", label: "Mobile Apps" },
    { id: "design", label: "UI/UX Design" },
  ]

  // Portfolio projects
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "web",
      description: "A modern e-commerce platform with real-time inventory management and payment integration.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
      link: "#",
      github: "#",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      title: "Fitness Tracking App",
      category: "mobile",
      description: "Cross-platform mobile app for tracking workouts, nutrition, and health metrics.",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80",
      tags: ["React Native", "Firebase", "Redux", "iOS/Android"],
      link: "#",
      github: "#",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      id: 3,
      title: "SaaS Dashboard",
      category: "design",
      description: "Clean and intuitive dashboard design for a B2B SaaS analytics platform.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      tags: ["Figma", "Design System", "Prototyping", "UI/UX"],
      link: "#",
      github: null,
      gradient: "from-orange-500 to-red-500",
    },
    {
      id: 4,
      title: "Real Estate Platform",
      category: "web",
      description: "Property listing platform with advanced search filters and virtual tours.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
      tags: ["React", "Node.js", "MongoDB", "Mapbox"],
      link: "#",
      github: "#",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      id: 5,
      title: "Food Delivery App",
      category: "mobile",
      description: "Full-featured food delivery app with real-time tracking and payment system.",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
      tags: ["Flutter", "Dart", "Google Maps", "Payment Gateway"],
      link: "#",
      github: "#",
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      id: 6,
      title: "Banking App Redesign",
      category: "design",
      description: "Modern redesign of a banking mobile app focusing on user experience and accessibility.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
      tags: ["Sketch", "User Research", "Wireframing", "Prototyping"],
      link: "#",
      github: null,
      gradient: "from-indigo-500 to-purple-500",
    },
  ]

  // Filter projects
  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge
            variant="outline"
            className="mb-4 border-2 border-purple-500/20 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10"
          >
            <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
            Our Portfolio
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our latest work and successful client collaborations
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category.id
                  ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30"
                  : "bg-background border-2 border-purple-500/20 hover:border-purple-500/40"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          key={activeFilter}
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              layout
              className="group"
            >
              <Card className="relative h-full border-2 border-purple-500/20 bg-background/50 backdrop-blur-sm overflow-hidden hover:border-purple-500/40 transition-all duration-300">
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden bg-muted">
                  <motion.div
                    className="absolute inset-0"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </motion.div>

                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />

                  {/* Hover Actions */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ y: 20 }}
                    whileHover={{ y: 0 }}
                  >
                    <Button
                      size="icon"
                      className="bg-white/90 hover:bg-white text-gray-900 shadow-lg"
                      asChild
                    >
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </Button>
                    {project.github && (
                      <Button
                        size="icon"
                        className="bg-white/90 hover:bg-white text-gray-900 shadow-lg"
                        asChild
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-5 h-5" />
                        </a>
                      </Button>
                    )}
                  </motion.div>

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge className={`bg-gradient-to-r ${project.gradient} border-0 text-white shadow-lg`}>
                      {categories.find(cat => cat.id === project.category)?.label.replace(" Apps", "").replace(" Design", "")}
                    </Badge>
                  </div>
                </div>

                {/* Project Info */}
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:via-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="border-purple-500/30 bg-purple-500/5 hover:bg-purple-500/10 text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-muted-foreground text-lg">
              No projects found in this category.
            </p>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-muted-foreground mb-6 text-lg">
            Have a project in mind? Lets bring it to life together.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:shadow-xl hover:shadow-purple-500/50 px-8 py-6 text-lg"
            >
              Start Your Project
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}