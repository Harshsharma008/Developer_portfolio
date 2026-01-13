"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code, Database, Smartphone, Zap, Globe, Shield } from "lucide-react"
export function ServicesSection() {
  const services = [
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "Complete web application development from frontend to backend, ensuring seamless user experiences.",
      features: ["React/Next.js Frontend", "Node.js/Express Backend", "Database Integration", "API Development"],
      price: "Starting at $20 /hr.",
      color: "text-white",
    },
    {
      icon: Database,
      title: "Backend Development",
      description: "Robust server-side solutions with scalable architecture and secure data management.",
      features: ["RESTful APIs", "Database Design", "Authentication Systems", "Performance Optimization"],
      price: "Starting at $15 /hr.",
      color: "text-white",
    },
    {
      icon: Zap,
      title: "Real-time Applications",
      description: "Interactive applications with live updates, chat systems, and collaborative features.",
      features: ["WebSocket Integration", "Live Chat Systems", "Real-time Notifications", "Collaborative Tools"],
      price: "Starting at $15 /hr.",
      color: "text-white",
    },
    {
      icon: Globe,
      title: "API Development",
      description: "Custom APIs and third-party integrations to connect your applications with external services.",
      features: ["REST API Design", "GraphQL Implementation", "Third-party Integrations", "API Documentation"],
      price: "Starting at $15 /hr.",
      color: "text-chart-5",
    },
   
    // {
    //   icon: Shield,
    //   title: "Security & Performance",
    //   description: "Secure applications with optimized performance and best practices implementation.",
    //   features: ["Security Audits", "Performance Optimization", "Code Reviews", "Best Practices"],
    //   price: "Starting at $1,200",
    //   color: "text-chart-3",
    // },
  ]

  const handleServiceClick = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }
  return (
    <section id="services" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Freelance <span className="text-zinc-500">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Professional web development services tailored to your business needs. Let's build something amazing
            together.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="glass-card p-6 h-full hover:neon-glow transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-secondary mb-4">
                    <service.icon className={`h-8 w-8 ${service.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </div>

                <div className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-secondary rounded-full" />
                      <span className="text-card-foreground text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto">
                  <div className="text-center mb-4">
                    <span className="text-2xl font-bold text-zinc-500">{service.price}</span>
                  </div>
                  <Button 
                    className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 cursor-pointer"
                    onClick={handleServiceClick}
                  >
                    Get Started
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-6">Need a custom solution? Let's discuss your project requirements.</p>
          <Button 
            size="lg" 
            className="bg-accent text-accent-foreground hover:bg-accent/90 neon-glow cursor-pointer"
            onClick={handleServiceClick}
          >
            Schedule a Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
