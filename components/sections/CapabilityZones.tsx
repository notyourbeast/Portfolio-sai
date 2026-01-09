'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Container from '@/components/layout/Container'
import { useRef } from 'react'

const capabilities = [
  {
    title: 'Data Analytics',
    number: '01',
    description: 'Transforming raw data into structured insights. Building pipelines that surface patterns, anomalies, and opportunities hidden in complex datasets.',
    approach: 'Statistical rigor meets practical application.',
    metrics: {
      label: 'Datasets processed',
      value: '50M+',
    },
  },
  {
    title: 'Full-Stack Engineering',
    number: '02',
    description: 'Architecting systems that scale. From database design to API development, building robust infrastructure that supports data-driven applications.',
    approach: 'Code that anticipates change.',
    metrics: {
      label: 'Systems deployed',
      value: '12+',
    },
  },
  {
    title: 'Quantitative Research',
    number: '03',
    description: 'Developing models that capture real-world dynamics. Testing hypotheses, validating assumptions, and building frameworks for decision-making.',
    approach: 'Rigorous methodology, practical outcomes.',
    metrics: {
      label: 'Models validated',
      value: '8+',
    },
  },
]

export default function CapabilityZones() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])

  return (
    <section 
      id="capabilities"
      ref={sectionRef}
      className="relative py-40 border-t border-neutral-200 overflow-hidden"
    >
      {/* Animated background grid */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 data-grid opacity-30"
      />

      <Container>
        {/* Section header with number */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-32"
        >
          <div className="flex items-start justify-between gap-8 mb-8">
            <div>
              <div className="text-sm font-mono text-neutral-500 mb-4">02 / Capabilities</div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light leading-tight">
                Three interconnected<br className="hidden sm:block" />domains
              </h2>
            </div>
            <div className="hidden lg:block text-right">
              <div className="text-6xl font-serif font-light text-neutral-200">02</div>
            </div>
          </div>
        </motion.div>

        {/* Capabilities grid - Asymmetric layout */}
        <div className="space-y-24">
          {capabilities.map((capability, index) => (
            <motion.div
              key={capability.title}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className={`grid lg:grid-cols-12 gap-8 lg:gap-12 items-start perspective-1000 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Left column - Number and title */}
              <div className={`lg:col-span-3 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="sticky top-32 space-y-6">
                  <div className="text-6xl font-serif font-light text-neutral-200 leading-none">
                    {capability.number}
                  </div>
                  <div>
                    <h3 className="text-3xl font-serif font-light mb-3">
                      {capability.title}
                    </h3>
                    <div className="w-16 h-px bg-neutral-300" />
                  </div>
                  {/* Metrics */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.25 }}
                    className="pt-6 border-t border-neutral-200"
                  >
                    <div className="text-xs font-mono text-neutral-500 mb-1 uppercase tracking-wide">
                      {capability.metrics.label}
                    </div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.3, type: 'spring' }}
                      className="text-2xl font-serif font-light text-neutral-900 number-display"
                    >
                      {capability.metrics.value}
                    </motion.div>
                  </motion.div>
                </div>
              </div>

              {/* Right column - Content */}
              <div className={`lg:col-span-9 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 1 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                  className="space-y-6 max-w-3xl"
                >
                  <p className="text-lg text-neutral-700 leading-relaxed">
                    {capability.description}
                  </p>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                    className="pt-4 border-t border-neutral-200"
                  >
                    <p className="text-sm text-neutral-600 font-mono">
                      {capability.approach}
                    </p>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
