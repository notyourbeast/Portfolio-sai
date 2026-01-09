'use client'

import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, useSpring } from 'framer-motion'

interface AnimatedNumberProps {
  value: number
  suffix?: string
  decimals?: number
  duration?: number
  className?: string
}

export default function AnimatedNumber({ 
  value, 
  suffix = '', 
  decimals = 0,
  duration = 2,
  className = ''
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  })

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [motionValue, isInView, value])

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      if (ref.current) {
        const formatted = latest.toFixed(decimals)
        ref.current.textContent = formatted + suffix
      }
    })
    return () => unsubscribe()
  }, [spring, suffix, decimals])

  return <span ref={ref} className={`number-display ${className}`}>0{suffix}</span>
}

