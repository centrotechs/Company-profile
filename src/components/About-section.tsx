"use client"

import * as React from "react"
import { motion, Variants } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Sparkles, 
  Target, 
  Heart, 
  Zap, 
  Users, 
  Award,
  Linkedin,
  Twitter,
  Github,
  Mail
} from "lucide-react"
import Image from "next/image"

export function AboutSection() {
  // Company values
  const values = [
    {
      icon: Target,
      title: "Mission Driven",
      description: "We're committed to delivering exceptional software solutions that drive real business results.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Heart,
      title: "Client First",
      description: "Your success is our success. We put your needs at the center of everything we do.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We stay ahead of the curve, using cutting-edge technologies to build future-proof solutions.",
      gradient: "from-orange-500 to-red-500",
    },
  ]

  // Company stats
  const stats = [
    { number: "50+", label: "Projects Delivered", icon: Award },
    { number: "30+", label: "Happy Clients", icon: Users },
    { number: "5+", label: "Years Experience", icon: Zap },
    { number: "98%", label: "Client Satisfaction", icon: Heart },
  ]

  // Team members
  const team = [
    {
      name: "Alex Johnson",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      bio: "Full-stack developer with 8+ years of experience building scalable web applications.",
      socials: {
        linkedin: "#",
        twitter: "#",
        github: "#",
        email: "alex@centerpoints.studio",
      },
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      name: "Sarah Mitchell",
      role: "Lead Designer",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      bio: "Creative designer passionate about creating beautiful, user-centered digital experiences.",
      socials: {
        linkedin: "#",
        twitter: "#",
        email: "sarah@centerpoints.studio",
      },
      gradient: "from-purple-500 to-pink-500",
    },
    {
      name: "Michael Chen",
      role: "Senior Developer",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
      bio: "Expert in mobile development with a focus on React Native and Flutter applications.",
      socials: {
        linkedin: "#",
        github: "#",
        email: "michael@centerpoints.studio",
      },
      gradient: "from-orange-500 to-red-500",
    },
    {
      name: "Emma Davis",
      role: "Project Manager",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
      bio: "Experienced PM ensuring projects are delivered on time and exceed client expectations.",
      socials: {
        linkedin: "#",
        twitter: "#",
        email: "emma@centerpoints.studio",
      },
      gradient: "from-green-500 to-emerald-500",
    },
  ]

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
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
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
            About Us
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Who We{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Are
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Were a passionate team of developers, designers, and innovators dedicated to transforming ideas into exceptional digital experiences.
          </p>
        </motion.div>

        {/* Company Story */}
        <motion.div
          className="max-w-4xl mx-auto mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="border-2 border-purple-500/20 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 backdrop-blur-sm">
            <CardContent className="p-8 md:p-12">
              <div className="space-y-6 text-center md:text-left">
                <h3 className="text-3xl font-bold mb-6">Our Story</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Founded in 2019, CenterPoints Studio began with a simple mission: to help businesses harness the power of technology to achieve their goals. What started as a small team of passionate developers has grown into a full-service software agency, delivering innovative solutions to clients worldwide.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We believe in the power of great software to transform businesses. Every project we undertake is an opportunity to push boundaries, solve complex problems, and create something extraordinary. Our diverse team brings together expertise in web development, mobile apps, UI/UX design, and more.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Today, were proud to have helped over 30 clients bring their visions to life, and were just getting started.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Company Values */}
        <motion.div
          className="mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3
            className="text-3xl font-bold text-center mb-12"
            variants={itemVariants}
          >
            Our Core Values
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div key={value.title} variants={itemVariants}>
                  <Card className="relative h-full border-2 border-purple-500/20 bg-background/50 backdrop-blur-sm hover:border-purple-500/40 transition-all duration-300 group">
                    <CardContent className="p-8 text-center space-y-4">
                      <motion.div
                        className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${value.gradient} bg-opacity-10 mb-4`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <h4 className="text-xl font-bold">{value.title}</h4>
                      <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Company Stats */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <Card className="border-2 border-purple-500/20 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 backdrop-blur-sm hover:border-purple-500/40 transition-all duration-300">
                    <CardContent className="p-6 text-center space-y-2">
                      <Icon className="w-8 h-8 mx-auto text-purple-500 mb-2" />
                      <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                        {stat.number}
                      </div>
                      <p className="text-sm text-muted-foreground font-medium">
                        {stat.label}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="text-center mb-12" variants={itemVariants}>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Team
              </span>
            </h3>
            <p className="text-lg text-muted-foreground">
              The talented people behind CenterPoints Studio
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="relative h-full border-2 border-purple-500/20 bg-background/50 backdrop-blur-sm overflow-hidden hover:border-purple-500/40 transition-all duration-300">
                  {/* Profile Image */}
                  <div className="relative h-72 overflow-hidden">
                    <motion.div
                      className="absolute inset-0"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    </motion.div>
                    
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${member.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />
                    
                    {/* Social Links Overlay */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40"
                      initial={{ y: 20 }}
                      whileHover={{ y: 0 }}
                    >
                      {member.socials.linkedin && (
                        <motion.a
                          href={member.socials.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                        >
                          <Linkedin className="w-5 h-5 text-gray-900" />
                        </motion.a>
                      )}
                      {member.socials.twitter && (
                        <motion.a
                          href={member.socials.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                        >
                          <Twitter className="w-5 h-5 text-gray-900" />
                        </motion.a>
                      )}
                      {member.socials.github && (
                        <motion.a
                          href={member.socials.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                        >
                          <Github className="w-5 h-5 text-gray-900" />
                        </motion.a>
                      )}
                      {member.socials.email && (
                        <motion.a
                          href={`mailto:${member.socials.email}`}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                        >
                          <Mail className="w-5 h-5 text-gray-900" />
                        </motion.a>
                      )}
                    </motion.div>
                  </div>

                  {/* Member Info */}
                  <CardContent className="p-6 space-y-3">
                    <div>
                      <h4 className="text-xl font-bold mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:via-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300">
                        {member.name}
                      </h4>
                      <Badge
                        className={`bg-gradient-to-r ${member.gradient} border-0 text-white text-xs`}
                      >
                        {member.role}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="max-w-3xl mx-auto border-2 border-purple-500/20 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 backdrop-blur-sm">
            <CardContent className="p-8 md:p-12 space-y-6">
              <h3 className="text-3xl font-bold">Want to Join Our Team?</h3>
              <p className="text-lg text-muted-foreground">
                Were always looking for talented individuals who share our passion for creating exceptional software.
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:shadow-xl hover:shadow-purple-500/50 px-8 py-6 text-lg"
                >
                  View Open Positions
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}