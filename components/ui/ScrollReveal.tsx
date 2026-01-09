'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  className?: string
}

export default function ScrollReveal({ 
  children, 
  delay = 0, 
  direction = 'up',
  className = '' 
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const directions = {
    up: { y: 50, opacity: 0 },
    down: { y: -50, opacity: 0 },
    left: { x: 50, opacity: 0 },
    right: { x: -50, opacity: 0 },
  }

  const initial = directions[direction]
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const y = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    direction === 'up' ? [50, 0, 0, -50] : direction === 'down' ? [-50, 0, 0, 50] : [0, 0, 0, 0]
  )
  const x = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    direction === 'left' ? [50, 0, 0, -50] : direction === 'right' ? [-50, 0, 0, 50] : [0, 0, 0, 0]
  )

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, x }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

