'use client'

import { useScroll } from 'framer-motion'
import { motion } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-neutral-100 z-50">
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="h-full bg-neutral-900 origin-left"
      />
    </div>
  )
}

