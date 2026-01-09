'use client'

import { motion } from 'framer-motion'
import Container from '@/components/layout/Container'
import dynamic from 'next/dynamic'

// Lazy load Spline to avoid SSR issues
// Uncomment when you have a Spline scene:
// const Spline = dynamic(() => import('@splinetool/react-spline'), {
//   ssr: false,
//   loading: () => (
//     <div className="w-full h-full flex items-center justify-center bg-neutral-50 text-neutral-400 text-sm">
//       Loading system object...
//     </div>
//   ),
// })

const researchTopics = [
  {
    title: 'Causal Inference in Observational Data',
    summary: 'Exploring methods to establish causality when randomized experiments aren\'t feasible. Current focus: instrumental variables and difference-in-differences approaches.',
    status: 'Active',
    progress: 75,
  },
  {
    title: 'Distributed Systems for Time-Series Analysis',
    summary: 'Building architectures that can process high-frequency time-series data at scale. Investigating trade-offs between consistency and latency.',
    status: 'Active',
    progress: 60,
  },
  {
    title: 'Model Interpretability in Production',
    summary: 'Developing frameworks to maintain model interpretability as systems scale. Balancing accuracy with explainability requirements.',
    status: 'Exploratory',
    progress: 30,
  },
]

export default function Research() {
  return (
    <section id="research" className="py-40 border-t border-neutral-200 bg-neutral-50 relative overflow-hidden">
      {/* Coordinate system background */}
      <div className="absolute inset-0">
        <div className="absolute left-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neutral-300/20 to-transparent" />
        <div className="absolute left-[50%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neutral-300/20 to-transparent" />
        <div className="absolute right-[15%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neutral-300/20 to-transparent" />
      </div>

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
              <div className="text-sm font-mono text-neutral-500 mb-4">04 / Research</div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light leading-tight">
                Ongoing investigations<br className="hidden sm:block" />into problems
              </h2>
            </div>
            <div className="hidden lg:block text-right">
              <div className="text-6xl font-serif font-light text-neutral-200">04</div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Research Topics - Left */}
          <div className="lg:col-span-7 space-y-16">
            {researchTopics.map((topic, index) => (
              <motion.div
                key={topic.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="space-y-6 pb-12 border-b border-neutral-200 last:border-0"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-serif font-light">
                        {topic.title}
                      </h3>
                      <span className="text-xs font-mono text-neutral-500 uppercase tracking-wide px-2 py-1 bg-neutral-200 rounded-sm">
                        {topic.status}
                      </span>
                    </div>
                    <p className="text-neutral-600 leading-relaxed">
                      {topic.summary}
                    </p>
                  </div>
                </div>
                
                {/* Progress indicator */}
                <div className="pt-4">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-500 mb-2">
                    <span>Progress</span>
                    <motion.span
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
                      className="number-display"
                    >
                      {topic.progress}%
                    </motion.span>
                  </div>
                  <div className="h-1 bg-neutral-200 rounded-full overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${topic.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-neutral-900 relative"
                    >
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.2 + 0.8 }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Spline System Object - Right */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, delay: 0.3 }}
              className="sticky top-32"
            >
              <div className="aspect-square w-full bg-neutral-100 border border-neutral-200 rounded-sm overflow-hidden relative">
                {/* Placeholder for Spline scene */}
                <div className="w-full h-full flex items-center justify-center text-neutral-400 text-sm text-center p-8">
                  <div>
                    <p className="mb-2 text-xs font-mono">Spline System Object</p>
                    <p className="text-[10px] text-neutral-400">
                      Abstract machine, data structure,<br />or financial curve sculpture
                    </p>
                  </div>
                  {/* Uncomment when you have a Spline scene:
                  <Spline
                    scene="https://prod.spline.design/YOUR_SCENE_URL.splinecode"
                    className="w-full h-full"
                  />
                  */}
                </div>
                
                {/* Coordinate overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-neutral-300/30" />
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-neutral-300/30" />
                </div>
              </div>
              
              {/* Caption */}
              <div className="mt-4 text-xs font-mono text-neutral-500 text-center">
                System visualization
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}
