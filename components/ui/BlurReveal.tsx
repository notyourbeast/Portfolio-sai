'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, ReactNode } from 'react'

interface BlurRevealProps {
  children: ReactNode
  className?: string
}

export default function BlurReveal({ children, className = '' }: BlurRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center']
  })

  const blur = useTransform(scrollYProgress, [0, 0.5, 1], [10, 0, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])

  return (
    <motion.div
      ref={ref}
      style={{ filter: `blur(${blur}px)`, opacity }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

