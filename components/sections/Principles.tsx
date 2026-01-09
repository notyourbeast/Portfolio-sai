'use client'

import { motion } from 'framer-motion'
import Container from '@/components/layout/Container'
import StaggerChildren from '@/components/ui/StaggerChildren'

const principles = [
  {
    number: '01',
    title: 'Rigorous Methodology',
    description: 'Every system starts with a clear hypothesis. I validate assumptions, test edge cases, and measure outcomes against defined metrics.',
    emphasis: 'Hypothesis-driven',
  },
  {
    number: '02',
    title: 'Practical Intelligence',
    description: 'Theoretical elegance means nothing if it doesn\'t solve a real problem. I prioritize solutions that work in production, not just in theory.',
    emphasis: 'Production-first',
  },
  {
    number: '03',
    title: 'Systems Thinking',
    description: 'Individual components are less important than how they interact. I design for the entire system, considering dependencies, failure modes, and scalability.',
    emphasis: 'Holistic design',
  },
  {
    number: '04',
    title: 'Continuous Learning',
    description: 'The field evolves rapidly. I maintain a practice of reading research papers, experimenting with new tools, and questioning established approaches.',
    emphasis: 'Adaptive practice',
  },
]

export default function Principles() {
  return (
    <section id="principles" className="py-40 border-t border-neutral-200 relative overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 data-grid opacity-10" />

      <Container className="relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-32"
        >
          <div className="flex items-start justify-between gap-8 mb-8">
            <div>
              <div className="text-sm font-mono text-neutral-500 mb-4">05 / Principles</div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light leading-tight">
                The methodology<br className="hidden sm:block" />I apply
              </h2>
            </div>
            <div className="hidden lg:block text-right">
              <div className="text-6xl font-serif font-light text-neutral-200">05</div>
            </div>
          </div>
          <p className="text-lg text-neutral-600 max-w-2xl">
            These aren&apos;t buzzwords—they&apos;re constraints that shape how I work.
          </p>
        </motion.div>

        {/* Principles grid - 2x2 layout */}
        <StaggerChildren className="grid md:grid-cols-2 gap-8 lg:gap-12" staggerDelay={0.15}>
          {principles.map((principle, index) => (
            <motion.div
              key={principle.number}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0 },
              }}
              className="group relative"
            >
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.3, type: 'spring', stiffness: 300 }}
                className="relative p-8 lg:p-12 bg-white border border-neutral-200 hover:border-neutral-300 transition-colors hover:shadow-lg"
              >
                {/* Number in corner */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="absolute top-8 right-8 text-4xl font-serif font-light text-neutral-100 group-hover:text-neutral-200 transition-colors"
                >
                  {principle.number}
                </motion.div>

                <div className="space-y-6 relative z-10">
                  <div>
                    <div className="text-xs font-mono text-neutral-500 mb-2 uppercase tracking-wide">
                      {principle.emphasis}
                    </div>
                    <h3 className="text-2xl font-serif font-light mb-4">
                      {principle.title}
                    </h3>
                  </div>
                  
                  <p className="text-neutral-600 leading-relaxed">
                    {principle.description}
                  </p>
                </div>

                {/* Decorative line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent origin-left"
                />
              </motion.div>
            </motion.div>
          ))}
        </StaggerChildren>
      </Container>
    </section>
  )
}
