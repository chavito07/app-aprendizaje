"use client"

import type React from "react"
import { motion, AnimatePresence } from "framer-motion"

interface AnimatedContentProps {
  children: React.ReactNode
  animationType?: "fade" | "slide" | "scale" | "slide-up"
  delay?: number
  duration?: number
  className?: string
}

export function AnimatedContent({
  children,
  animationType = "fade",
  delay = 0,
  duration = 0.5,
  className = "",
}: AnimatedContentProps) {
  const variants = {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    slide: {
      initial: { opacity: 0, x: -50 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 50 },
    },
    "slide-up": {
      initial: { opacity: 0, y: 30 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -30 },
    },
    scale: {
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.8 },
    },
  }

  const selectedVariant = variants[animationType]

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={selectedVariant.initial}
        animate={selectedVariant.animate}
        exit={selectedVariant.exit}
        transition={{
          duration,
          delay,
          ease: "easeInOut",
        }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

// Componente especializado para transiciones de tema
interface TopicTransitionProps {
  children: React.ReactNode
  topicKey: string | number
}

export function TopicTransition({ children, topicKey }: TopicTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={topicKey}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        transition={{
          duration: 0.4,
          ease: [0.4, 0, 0.2, 1],
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
