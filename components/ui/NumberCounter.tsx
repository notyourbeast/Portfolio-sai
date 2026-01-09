'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface NumberCounterProps {
  value: number
  suffix?: string
  duration?: number
  decimals?: number
}

export default function NumberCounter({ 
  value, 
  suffix = '', 
  duration = 2,
  decimals = 0 
}: NumberCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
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

  return <span ref={ref} className="number-display">0{suffix}</span>
}

