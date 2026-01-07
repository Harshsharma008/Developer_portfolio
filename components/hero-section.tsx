"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Download, Calendar, Eye, Sparkles } from "lucide-react"

export function HeroSection() {
  const floatingElements = Array.from({ length: 8 }, (_, i) => (
    <motion.div
      key={i}
      className={`absolute rounded-full opacity-20 ${
        i % 3 === 0 ? "w-2 h-2 bg-slate-400" : i % 3 === 1 ? "w-3 h-3 bg-slate-500" : "w-1 h-1 bg-slate-300"
      }`}
      animate={{
        y: [0, -40, 0],
        x: [0, Math.random() * 30 - 15, 0],
        opacity: [0.2, 0.4, 0.2],
      }}
      transition={{
        duration: 6 + Math.random() * 4,
        repeat: Number.POSITIVE_INFINITY,
        delay: Math.random() * 3,
      }}
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
    />
  ))

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-500/5 via-transparent to-slate-400/5" />

      {/* Enhanced Floating Elements */}
      {floatingElements}

      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-slate-500/10 to-slate-400/10 rounded-full blur-3xl glow-rotate" />
      <div
        className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-slate-400/10 to-slate-500/10 rounded-full blur-3xl glow-rotate"
        style={{ animationDelay: "-10s" }}
      />

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-border/50 mb-6">
              <Sparkles className="w-4 h-4 text-foreground" />
              <span className="text-sm font-medium text-foreground">Available for Freelance Projects</span>
            </div>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-8 text-balance leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Hi, I'm <span className="text-foreground text-accent-glow">Harsh</span>
            <br />
            <span className="text-4xl md:text-6xl text-muted-foreground font-light">MERN Stack Developer</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-muted-foreground mb-12 text-pretty max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Building scalable web applications that transform ideas into reality. Specializing in modern Next.js, Node.js,
            and full-stack solutions.
          </motion.p>

          {/* <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          > */}
            {/* <Button
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 accent-glow group px-8 py-6 text-lg font-semibold"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Book a Demo
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button> */}

            {/* <Button
              size="lg"
              variant="outline"
              className="border-border text-foreground hover:bg-muted hover:text-foreground bg-transparent backdrop-blur-sm px-8 py-6 text-lg"
            
            >
              <Eye className="mr-2 h-5 w-5" />
              View Projects
            </Button> */}

            {/* <Button
              size="lg"
              variant="ghost"
              className="text-muted-foreground hover:text-foreground hover:bg-muted/50 px-8 py-6 text-lg"
            >
              <Download className="mr-2 h-5 w-5" />
              Resume
            </Button>
          </motion.div> */}

          <motion.div
            className="mt-16 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {["React", "Node.js", "MongoDB", "Express", "TypeScript", "Next.js"].map((tech, index) => (
              <div
                key={tech}
                className="px-4 py-2 rounded-full glass border border-border/50 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-border transition-all duration-300"
              >
                {tech}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Enhanced Scroll Indicator */}
        {/* <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <div className="w-6 h-10 border-2 border-muted-foreground/60 rounded-full flex justify-center backdrop-blur-sm">
            <motion.div
              className="w-1 h-3 bg-muted-foreground rounded-full mt-2"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            />
          </div>
        </motion.div> */}
      </div>
    </section>
  )
}
