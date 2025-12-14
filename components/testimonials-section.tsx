"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "Ravina",
      role: "CEO, TechStart Inc.",
      content:
        "Harsh delivered an exceptional e-commerce platform that exceeded our expectations. His attention to detail and technical expertise are outstanding.",
      rating: 5,
      avatar: "/professional-woman-avatar.png",
    },
    {
      id: 2,
      name: "Shubham Patodia",
      role: "CEO, Founder",
      content:
        "Working with Harsh was a game-changer for our project. He built a Blog website that met our needs and exceeded our expectations.",
      rating: 5,
      avatar: "/professional-man-avatar.png",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Founder, EduTech Solutions",
      content:
        "Harsh transformed our vision into a beautiful, functional learning management system. His communication and project management skills are top-notch.",
      rating: 4,
      avatar: "/professional-woman-avatar-2.png",
    },
    {
      id: 4,
      name: "David Thompson",
      role: "CTO, FinanceFlow",
      content:
        "The API gateway Harsh built for us is robust, secure, and perfectly documented. He truly understands enterprise-level requirements.",
      rating: 4,
      avatar: "/professional-man-avatar-2.png",
    },
    {
      id: 5,
      name: "Lisa Park",
      role: "Marketing Director, SocialBuzz",
      content:
        "Our social media dashboard is now the envy of our competitors. Harsh delivered on time, on budget, and with exceptional quality.",
      rating: 5,
      avatar: "/professional-woman-avatar-3.jpg",
    },
    {
      id: 6,
      name: "Abhishek",
      role: "Operations Manager, TaskFlow",
      content:
        "The project management system Harsh created has revolutionized how our team collaborates. Highly recommended for any development needs.",
      rating: 5,
      avatar: "/professional-man-avatar-3.jpg",
    },
  ]

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Client <span className="text-zinc-500">Testimonials</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Don't just take my word for it. Here's what my clients say about working with me.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Card className="glass-card p-6 h-full hover:neon-glow transition-all duration-300">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-300 text-secondary " />
                  ))}
                </div>

                <blockquote className="text-card-foreground mb-6 leading-relaxed">"{testimonial.content}"</blockquote>

                <div className="flex items-center space-x-4 mt-auto">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-card-foreground">{testimonial.name}</h4>
                    {/* <p className="text-muted-foreground text-sm">{testimonial.role}</p> */}
                  </div>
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
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-card-foreground mb-4">Ready to Join These Happy Clients?</h3>
            <p className="text-muted-foreground mb-6">
              Let's discuss your project and see how I can help bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} className="text-center">
                <div className="text-3xl font-bold text-zinc-400">50+</div>
                <div className="text-muted-foreground">Projects Completed</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="text-center">
                <div className="text-3xl font-bold text-zinc-400">98%</div>
                <div className="text-muted-foreground">Client Satisfaction</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="text-center">
                <div className="text-3xl font-bold text-chart-4">5★</div>
                <div className="text-muted-foreground">Average Rating</div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
