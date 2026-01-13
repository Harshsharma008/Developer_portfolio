"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import emailjs from "@emailjs/browser"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Send, Calendar, MessageSquare, CheckCircle, AlertCircle } from "lucide-react"
import { sendEmail } from "@/lib/mail"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState<string>("")

  // Initialize EmailJS when component mounts
  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '2QMd122AJIdMwehJM'
    if (publicKey) {
      try {
        emailjs.init(publicKey)
      } catch (error) {
        console.error("Failed to initialize EmailJS:", error)
      }
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")
    setErrorMessage("")

    // Validate required fields
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus("error")
      setErrorMessage("Please fill in all required fields (Name, Email, and Project Details).")
      setIsSubmitting(false)
      return
    }

    try {
      await sendEmail({
        name: formData.name,
        email: formData.email,
        subject: `New Project Inquiry - ${formData.projectType || "General Inquiry"}`,
        message: `
Project Type: ${formData.projectType || "Not specified"}
Budget: ${formData.budget || "Not specified"}
Timeline: ${formData.timeline || "Not specified"}

Message:
${formData.message}
        `.trim(),
      })

      setSubmitStatus("success")
      setFormData({
        name: "",
        email: "",
        projectType: "",
        budget: "",
        timeline: "",
        message: "",
      })
    } catch (error: any) {
      console.error("Error sending email:", error)
      setSubmitStatus("error")
      setErrorMessage(error?.message || "Failed to send message. Please try again or contact me directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "harsharma012002@gmail.com",
      href: "mailto:harsharma012002@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8890246787",
      href: "tel:+91 8890246787",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Gurugram, Haryana",
      href: "#",
    },
  ]

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Let's Work <span className="text-foreground text-accent-glow">Together</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Ready to bring your project to life? Get in touch and let's discuss how I can help you achieve your goals.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Card className="glass-card p-8">
              <h3 className="text-2xl font-bold text-card-foreground mb-6">Tell Me About Your Project</h3>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <p className="text-green-500">Message sent successfully! I'll get back to you soon.</p>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                  <p className="text-red-500 text-sm">{errorMessage || "Failed to send message. Please try again or contact me directly."}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">Your Name *</label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="glass-card border-border"
                      placeholder="John Doe"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">Email Address *</label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="glass-card border-border"
                      placeholder="john@example.com"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">Project Type</label>
                  <Select onValueChange={(value) => handleInputChange("projectType", value)} disabled={isSubmitting}>
                    <SelectTrigger className="glass-card border-border">
                      <SelectValue placeholder="Select project type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-stack">Full-Stack Development</SelectItem>
                      <SelectItem value="frontend">Frontend Development</SelectItem>
                      <SelectItem value="backend">Backend Development</SelectItem>
                      <SelectItem value="api">API Development</SelectItem>
                      <SelectItem value="real-time">Real-time Applications</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">Budget Range</label>
                    <Select onValueChange={(value) => handleInputChange("budget", value)} disabled={isSubmitting}>
                      <SelectTrigger className="glass-card border-border">
                        <SelectValue placeholder="Select budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="below-1k">$below $1,000</SelectItem>
                        <SelectItem value="1k-5k">$1,000 - $5,000</SelectItem>
                        <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                        <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                        <SelectItem value="25k+">$25,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">Timeline</label>
                    <Select onValueChange={(value) => handleInputChange("timeline", value)} disabled={isSubmitting}>
                      <SelectTrigger className="glass-card border-border">
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asap">ASAP</SelectItem>
                        <SelectItem value="1-2weeks">1-2 weeks</SelectItem>
                        <SelectItem value="1month">1 month</SelectItem>
                        <SelectItem value="2-3months">2-3 months</SelectItem>
                        <SelectItem value="flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">Project Details *</label>
                  <Textarea
                    required
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    className="glass-card border-border min-h-[120px]"
                    placeholder="Tell me about your project, requirements, and any specific features you need..."
                    disabled={isSubmitting}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-foreground text-background hover:bg-foreground/90 accent-glow"
                  disabled={isSubmitting}
                >
                  <Send className="mr-2 h-5 w-5" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info & Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Information */}
            <Card className="glass-card p-8">
              <h3 className="text-2xl font-bold text-card-foreground mb-6">Get In Touch</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={info.label}
                    href={info.href}
                    whileHover={{ x: 10 }}
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-foreground to-muted-foreground rounded-full flex items-center justify-center">
                      <info.icon className="h-6 w-6 text-background" />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">{info.label}</p>
                      <p className="text-muted-foreground">{info.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </Card>
<h3 className="text-2xl font-bold text-card-foreground mb-6">Your dream project deserves to be real — 
  <span className="text-3xl text-zinc-500"> let’s build it together.</span>
</h3>
            {/* Quick Actions */}
            {/* <Card className="glass-card p-8">
              <h3 className="text-2xl font-bold text-card-foreground mb-6">Quick Actions</h3>
              <div className="space-y-4">
                <Button size="lg" className="w-full bg-muted text-muted-foreground hover:bg-muted/80 justify-start">
                  <Calendar className="mr-3 h-5 w-5" />
                  Schedule a Call
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full justify-start border-border text-foreground hover:bg-muted hover:text-foreground bg-transparent"
                >
                  <MessageSquare className="mr-3 h-5 w-5" />
                  Start a Chat
                </Button>
              </div>
            </Card> */}

            {/* Availability */}
            {/* <Card className="glass-card p-8">
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Availability</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-card-foreground">Response Time</span>
                  <span className="text-foreground font-medium">Within 24 hours</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-card-foreground">Current Status</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-500 font-medium">Available</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-card-foreground">Next Opening</span>
                  <span className="text-muted-foreground font-medium">January 2025</span>
                </div>
              </div>
            </Card> */}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
