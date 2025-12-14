"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    const timers = [
      setTimeout(() => setCurrentStep(1), 1000), // Show "Hi, I am Harsh Sharma"
      setTimeout(() => setCurrentStep(2), 3500), // Show "MERN Stack Developer"
      setTimeout(() => setCurrentStep(3), 6000), // Show loading animation
      setTimeout(() => onComplete(), 8000), // Complete loading
    ]

    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center gradient-bg subtle-grid"
    >
      <div className="text-center max-w-2xl px-4">
        <AnimatePresence mode="wait">
          {currentStep === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="h-20"
            />
          )}

          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <h1 className="text-4xl md:text-6xl font-bold text-foreground typewriter">Hi, I am Harsh Sharma</h1>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-foreground typewritter">Full Stack Developer</h2>
              <div className="flex justify-center space-x-4">
                {["MongoDB", "Express", "React", "Node.js"].map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    className="px-3 py-1 glass rounded-full text-sm text-muted-foreground"
                  >
                    {tech}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="w-16 h-16 mx-auto border-3 border-accent/30 border-t-accent rounded-full"
              />
              {/* <p className="text-lg text-muted-foreground">Loading Portfolio...</p> */}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
