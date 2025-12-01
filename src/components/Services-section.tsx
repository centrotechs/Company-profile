"use client"

import * as React from "react"
import { motion, Variants } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Sparkles, Zap, Rocket, Star } from "lucide-react"

export function ServicesSection() {
  const [isAnnual, setIsAnnual] = React.useState(false)

  // Service categories with icons
  const services = [
    {
      icon: Zap,
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies",
      features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Cross-browser Compatible"],
    },
    {
      icon: Sparkles,
      title: "Mobile Development",
      description: "Native and cross-platform mobile apps for iOS and Android",
      features: ["Native Performance", "Push Notifications", "Offline Support", "App Store Ready"],
    },
    {
      icon: Rocket,
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces that users love",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    },
  ]

  // Pricing tiers
  const pricingPlans = [
    {
      name: "Starter",
      description: "Perfect for small projects and MVPs",
      price: { monthly: 999, annual: 899 },
      badge: null,
      features: [
        "Up to 5 pages/screens",
        "Responsive design",
        "Basic SEO setup",
        "1 month support",
        "Source code included",
      ],
      highlighted: false,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      name: "Professional",
      description: "Ideal for growing businesses",
      price: { monthly: 2499, annual: 2199 },
      badge: "Most Popular",
      features: [
        "Up to 15 pages/screens",
        "Advanced animations",
        "SEO optimization",
        "3 months support",
        "API integration",
        "Admin dashboard",
        "Analytics setup",
      ],
      highlighted: true,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      name: "Enterprise",
      description: "For large-scale applications",
      price: { monthly: 4999, annual: 4499 },
      badge: "Best Value",
      features: [
        "Unlimited pages/screens",
        "Custom features",
        "Advanced SEO & Analytics",
        "6 months support",
        "Multiple API integrations",
        "Custom admin panel",
        "Performance optimization",
        "Security audit",
        "Priority support",
      ],
      highlighted: false,
      gradient: "from-orange-500 to-red-500",
    },
  ]

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
    <section id="services" className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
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
            Our Services
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What We{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Offer
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive software solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div key={service.title} variants={itemVariants}>
                <Card className="relative h-full border-2 border-purple-500/20 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 backdrop-blur-sm hover:border-purple-500/40 transition-all duration-300 group">
                  <CardHeader>
                    <div className="mb-4 inline-flex p-3 rounded-xl bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 w-fit group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-purple-500" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-purple-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Pricing Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Simple{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Choose the plan that fits your needs
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-3 p-1 rounded-full bg-muted">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                !isAnnual
                  ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-lg"
                  : "text-muted-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                isAnnual
                  ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-lg"
                  : "text-muted-foreground"
              }`}
            >
              Annual
              <Badge className="ml-2 bg-green-500/20 text-green-600 border-green-500/30 hover:bg-green-500/20">
                Save 10%
              </Badge>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`relative ${plan.highlighted ? "md:-mt-4" : ""}`}
            >
              <Card
                className={`relative h-full border-2 backdrop-blur-sm transition-all duration-300 ${
                  plan.highlighted
                    ? "border-purple-500 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 shadow-xl shadow-purple-500/20 md:scale-105"
                    : "border-purple-500/20 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 hover:border-purple-500/40"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 border-0 px-4 py-1">
                      <Star className="w-3 h-3 mr-1 fill-white" />
                      {plan.badge}
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-8 pt-8">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <CardDescription className="text-base mb-6">
                    {plan.description}
                  </CardDescription>

                  <div className="space-y-2">
                    <motion.div
                      className="text-5xl font-bold"
                      key={isAnnual ? "annual" : "monthly"}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                        ${isAnnual ? plan.price.annual : plan.price.monthly}
                      </span>
                    </motion.div>
                    <p className="text-muted-foreground text-sm">
                      per project / {isAnnual ? "annual billing" : "monthly billing"}
                    </p>
                    {isAnnual && (
                      <p className="text-xs text-green-600">
                        Save ${plan.price.monthly - plan.price.annual} per project
                      </p>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="pt-6">
                  <Button
                    size="lg"
                    className={`w-full ${
                      plan.highlighted
                        ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:shadow-xl hover:shadow-purple-500/50"
                        : "border-2 border-purple-500/30 hover:border-purple-500/50 hover:bg-gradient-to-r hover:from-blue-500/10 hover:via-purple-500/10 hover:to-pink-500/10"
                    }`}
                    variant={plan.highlighted ? "default" : "outline"}
                  >
                    Get Started
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-muted-foreground mb-4">
            Need a custom solution? Weve got you covered.
          </p>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-purple-500/30 hover:border-purple-500/50 hover:bg-gradient-to-r hover:from-blue-500/10 hover:via-purple-500/10 hover:to-pink-500/10"
          >
            Contact Us for Custom Pricing
          </Button>
        </motion.div>
      </div>
    </section>
  )
}