'use client'

import { motion } from 'framer-motion'
import Container from '@/components/layout/Container'
import MagneticButton from '@/components/ui/MagneticButton'

export default function Contact() {
  return (
    <section id="contact" className="py-40 border-t border-neutral-200 bg-neutral-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute left-[20%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neutral-300/20 to-transparent" />
        <div className="absolute right-[25%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neutral-300/20 to-transparent" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center space-y-12"
        >
          {/* Section number */}
          <div className="text-sm font-mono text-neutral-500 mb-4">06 / Contact</div>

          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light leading-tight">
              If you&apos;re working on a problem
            </h2>
            <p className="text-xl text-neutral-600 leading-relaxed">
              that requires data, systems thinking, or quantitative research, I&apos;d like to hear about it.
            </p>
          </div>
          
          <div className="pt-12 space-y-6">
            <MagneticButton href="mailto:your.email@example.com">
              <motion.a
                href="mailto:your.email@example.com"
                whileHover={{ opacity: 0.7 }}
                className="block text-2xl md:text-3xl font-serif font-light text-neutral-900 hover:text-neutral-700 transition-all relative group"
              >
                your.email@example.com
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  className="absolute bottom-0 left-0 right-0 h-px bg-neutral-900 origin-left"
                />
              </motion.a>
            </MagneticButton>
            
            <div className="flex justify-center gap-12 pt-8">
              <MagneticButton>
                <motion.a
                  href="#"
                  whileHover={{ y: -2 }}
                  className="text-sm font-mono text-neutral-500 hover:text-neutral-700 transition-colors"
                >
                  LinkedIn
                </motion.a>
              </MagneticButton>
              <MagneticButton>
                <motion.a
                  href="#"
                  whileHover={{ y: -2 }}
                  className="text-sm font-mono text-neutral-500 hover:text-neutral-700 transition-colors"
                >
                  GitHub
                </motion.a>
              </MagneticButton>
              <MagneticButton>
                <motion.a
                  href="#"
                  whileHover={{ y: -2 }}
                  className="text-sm font-mono text-neutral-500 hover:text-neutral-700 transition-colors"
                >
                  Twitter
                </motion.a>
              </MagneticButton>
            </div>
          </div>

          {/* Footer note */}
          <div className="pt-16 mt-16 border-t border-neutral-200">
            <p className="text-xs font-mono text-neutral-400">
              Built with Next.js, TypeScript, and Framer Motion
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
