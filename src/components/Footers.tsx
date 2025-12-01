"use client"

import * as React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Github,
  Instagram,
  Facebook,
  Youtube,
  ArrowRight,
  Heart,
  ExternalLink,
} from "lucide-react"

export function Footer() {
  const [email, setEmail] = React.useState("")
  const [isSubscribed, setIsSubscribed] = React.useState(false)

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  // Footer navigation links
  const footerLinks = {
    company: [
      { label: "About Us", href: "#about" },
      { label: "Our Team", href: "#about" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Press Kit", href: "#" },
    ],
    services: [
      { label: "Web Development", href: "#services" },
      { label: "Mobile Apps", href: "#services" },
      { label: "UI/UX Design", href: "#services" },
      { label: "Consulting", href: "#services" },
      { label: "Maintenance", href: "#services" },
    ],
    resources: [
      { label: "Portfolio", href: "#projects" },
      { label: "Case Studies", href: "#" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Pricing", href: "#services" },
      { label: "FAQ", href: "#" },
    ],
    legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "License", href: "#" },
      { label: "Sitemap", href: "#" },
    ],
  }

  // Social media links
  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn", color: "hover:text-[#0A66C2]" },
    { icon: Twitter, href: "#", label: "Twitter", color: "hover:text-[#1DA1F2]" },
    { icon: Github, href: "#", label: "GitHub", color: "hover:text-[#333]" },
    { icon: Instagram, href: "#", label: "Instagram", color: "hover:text-[#E4405F]" },
    { icon: Facebook, href: "#", label: "Facebook", color: "hover:text-[#1877F2]" },
    { icon: Youtube, href: "#", label: "YouTube", color: "hover:text-[#FF0000]" },
  ]

  // Contact info
  const contactInfo = [
    { icon: Mail, text: "hello@centerpoints.studio", href: "mailto:hello@centerpoints.studio" },
    { icon: Phone, text: "+1 (555) 123-4567", href: "tel:+15551234567" },
    { icon: MapPin, text: "San Francisco, CA", href: "#" },
  ]

  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-muted/50 border-t border-purple-500/20">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
            {/* Company Info - Takes 2 columns */}
            <div className="lg:col-span-2 space-y-6">
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  CenterPoints Studio
                </span>
              </Link>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                We're a passionate team transforming ideas into exceptional digital experiences through innovative software solutions.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                {contactInfo.map((item) => {
                  const Icon = item.icon
                  return (
                    <motion.a
                      key={item.text}
                      href={item.href}
                      className="flex items-center gap-3 text-sm text-muted-foreground hover:text-purple-500 transition-colors group"
                      whileHover={{ x: 5 }}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span>{item.text}</span>
                    </motion.a>
                  )
                })}
              </div>

              {/* Social Media */}
              <div className="flex gap-3 pt-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2.5 rounded-lg border-2 border-purple-500/20 bg-background/50 hover:border-purple-500/40 transition-all duration-300 ${social.color}`}
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={social.label}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.a>
                  )
                })}
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-bold mb-4 text-lg">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-purple-500 transition-colors inline-flex items-center group"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3 h-3 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h3 className="font-bold mb-4 text-lg">Services</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-purple-500 transition-colors inline-flex items-center group"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3 h-3 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h3 className="font-bold mb-4 text-lg">Resources</h3>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-purple-500 transition-colors inline-flex items-center group"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3 h-3 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="font-bold mb-4 text-lg">Legal</h3>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-purple-500 transition-colors inline-flex items-center group"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3 h-3 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <motion.div
            className="mt-16 p-8 rounded-2xl border-2 border-purple-500/20 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="max-w-2xl mx-auto text-center space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-2">
                <Mail className="w-4 h-4 text-purple-500" />
                <span className="text-sm font-medium">Newsletter</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold">
                Stay Updated with Our Latest Projects
              </h3>
              <p className="text-muted-foreground">
                Subscribe to our newsletter and get exclusive insights, tips, and updates delivered to your inbox.
              </p>

              {!isSubscribed ? (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 mt-6 max-w-md mx-auto">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 border-2 border-purple-500/20 focus:border-purple-500/40"
                  />
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      type="submit"
                      className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:shadow-lg hover:shadow-purple-500/50 w-full sm:w-auto"
                    >
                      Subscribe
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </motion.div>
                </form>
              ) : (
                <motion.div
                  className="flex items-center justify-center gap-2 text-green-600 py-3"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    ✓
                  </motion.div>
                  <span className="font-medium">Thank you for subscribing!</span>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        <Separator className="bg-purple-500/20" />

        {/* Bottom Footer */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <span>© {currentYear} CenterPoints Studio. Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
              <span>in San Francisco</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link href="#" className="hover:text-purple-500 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-purple-500 transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-purple-500 transition-colors">
                Cookie Settings
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <span>Built with</span>
              <Link
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:text-purple-500 transition-colors inline-flex items-center gap-1"
              >
                Next.js
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 p-3 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300 z-40"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, y: -3 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
      >
        <ArrowRight className="w-5 h-5 rotate-[-90deg]" />
      </motion.button>
    </footer>
  )
}