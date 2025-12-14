"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Server } from "lucide-react"
import Image from "next/image"

export function AboutSection() {
  const skills = [
    { name: "MongoDB", level: 90, category: "Database" },
    { name: "Express.js", level: 95, category: "Backend" },
    { name: "React.js", level: 98, category: "Frontend" },
    { name: "Node.js", level: 92, category: "Backend" },
    { name: "Next.js", level: 88, category: "Frontend" },
    { name: "TypeScript", level: 85, category: "Language" },
    { name: "Tailwind CSS", level: 90, category: "Styling" },
    { name: "Socket.io", level: 80, category: "Real-time" },
    { name: "Redis", level: 75, category: "Cache" },
    { name: "AWS", level: 70, category: "Cloud" },
  ]

  const categories = [
    { name: "Frontend Development", icon: Code, color: "text-chart-4" },
    { name: "Backend Development", icon: Server, color: "text-chart-4" },
    { name: "Database Design", icon: Database, color: "text-chart-4" },
  ]

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            About <span className="text-zinc-500">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Passionate MERN Stack Developer with 2+ years of experience building scalable web applications. I specialize
            in creating modern, responsive, and user-friendly solutions that drive business growth.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile & Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Card className="glass-card p-6">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center">
                  {/* <span className="text-2xl font-bold text-background">HS</span> */}
                  <Image src="/harsh.png" className="rounded-full" alt="Harsh Sharma" width={100} height={100} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Harsh Sharma</h3>
                  <p className="text-secondary">Full-Stack Developer</p>
                </div>
              </div>
              <p className="text-card-foreground leading-relaxed">
                I'm a dedicated developer who loves turning complex problems into simple, beautiful solutions. My
                expertise spans the entire web development stack, from crafting intuitive user interfaces to building
                robust backend systems.
              </p>
            </Card>

            {/* Categories */}
            <div className="grid grid-cols-2 gap-4">
              {categories.map((category, index) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass-card p-4 hover:neon-glow transition-all duration-300">
                    <category.icon className={`h-8 w-8 ${category.color} mb-2`} />
                    <h4 className="font-semibold text-card-foreground">{category.name}</h4>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-foreground mb-6">Technical Skills</h3>
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-card-foreground font-medium">{skill.name}</span>
                    <Badge variant="secondary" className="text-xs">
                      {skill.category}
                    </Badge>
                  </div>
                  <div className="w-full bg-input rounded-full h-2">
                    <motion.div
                      className="h-2 bg-gradient-to-r from-secondary to-accent rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.05 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
