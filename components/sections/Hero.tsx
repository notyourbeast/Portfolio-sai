'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Container from '@/components/layout/Container'
import Image from 'next/image'
import { useRef } from 'react'
import AnimatedBackground from '@/components/ui/AnimatedBackground'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section 
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden data-grid"
    >
      {/* Coordinate system lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[8%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neutral-300/30 to-transparent" />
        <div className="absolute left-[50%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neutral-300/20 to-transparent" />
        <div className="absolute right-[12%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neutral-300/30 to-transparent" />
      </div>

      <Container className="relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-20 md:pt-32 pb-12 md:pb-20">
          {/* Left margin with metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="hidden lg:block lg:col-span-1 pt-8"
          >
            <div className="space-y-12 text-xs font-mono text-neutral-400">
              <div>
                <div className="text-2xl font-sans font-light text-neutral-900 mb-1">01</div>
                <div className="uppercase tracking-wider">Introduction</div>
              </div>
              <div className="space-y-1">
                <div className="text-neutral-600">Data → Systems</div>
                <div className="text-neutral-600">Systems → Decisions</div>
              </div>
            </div>
          </motion.div>

          {/* Portrait - Asymmetric placement */}
          <motion.div
            style={{ y, opacity }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 order-2 lg:order-2 relative"
          >
            <div className="sticky top-32">
              <div className="relative aspect-[4/5] w-full">
                <div className="absolute -inset-4 bg-neutral-100/50 -z-10" />
                <div className="relative w-full h-full bg-neutral-50 border border-neutral-200/50">
                  <div className="absolute inset-0 flex items-center justify-center text-neutral-400 text-sm">
                    {/* Placeholder for portrait */}
                    <div className="text-center p-8">
                      <p className="mb-2 text-xs font-mono">Portrait</p>
                      <p className="text-[10px] text-neutral-400">Studio / natural light</p>
                    </div>
                    {/* Uncomment when you have the portrait:
                    <Image
                      src="/portrait.jpg"
                      alt="Portrait"
                      fill
                      className="object-cover"
                      priority
                    />
                    */}
                  </div>
                </div>
                {/* Decorative corner element */}
                <div className="absolute -bottom-2 -right-2 w-16 h-16 border-r-2 border-b-2 border-neutral-300/50" />
              </div>
            </div>
          </motion.div>

          {/* Main content - Wide column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 order-1 lg:order-3 space-y-12"
          >
            {/* Large statement */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-xs font-mono text-neutral-500 uppercase tracking-[0.2em] mb-4"
              >
                Statement of Purpose
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] xl:text-[6.5rem] font-serif font-light leading-[0.95] text-balance"
              >
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="inline-block"
                >
                  I build systems that extract
                </motion.span>{' '}
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                  className="relative inline-block"
                >
                  <span className="relative z-10">meaning</span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-2 left-0 right-0 h-3 bg-accent/10 -z-0"
                    style={{ transformOrigin: 'left' }}
                  />
                </motion.span>{' '}
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.1 }}
                  className="inline-block"
                >
                  from data and turn it into real-world decisions.
                </motion.span>
              </motion.h1>
            </div>

            {/* Supporting text with metrics */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid md:grid-cols-2 gap-8 pt-8 border-t border-neutral-200"
            >
              <div className="space-y-4">
                <p className="text-lg text-neutral-700 leading-relaxed">
                  Working at the intersection of data analytics, full-stack engineering, and quantitative research.
                </p>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  Each system I build is a hypothesis about how data can be transformed into actionable intelligence.
                </p>
              </div>
              
              {/* Quick metrics */}
              <div className="space-y-6 pt-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-serif font-light text-neutral-900">3</span>
                  <span className="text-sm text-neutral-500 font-mono">domains</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-serif font-light text-neutral-900">∞</span>
                  <span className="text-sm text-neutral-500 font-mono">hypotheses</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-xs font-mono text-neutral-400">
          <span>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-neutral-300"
          />
        </div>
      </motion.div>

      {/* Animated background */}
      <AnimatedBackground />
    </section>
  )
}
