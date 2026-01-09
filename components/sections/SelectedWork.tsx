'use client'

import { motion } from 'framer-motion'
import Container from '@/components/layout/Container'
import BlurReveal from '@/components/ui/BlurReveal'
import CardHover from '@/components/ui/CardHover'

const caseStudies = [
  {
    id: 1,
    number: '01',
    title: 'Predictive Analytics Platform',
    domain: 'Data Analytics × Full-Stack',
    challenge: 'A financial services firm needed to predict client churn with 85%+ accuracy, but their existing models were failing on edge cases and couldn\'t adapt to changing market conditions.',
    approach: 'Built a hybrid model combining time-series analysis with behavioral clustering. Developed a real-time pipeline that processes transaction data, applies feature engineering, and updates predictions every 6 hours.',
    outcome: 'Reduced false positives by 40%, enabling the retention team to focus on high-probability churn cases. The system now processes 2M+ transactions daily with sub-100ms latency.',
    technologies: ['Python', 'PostgreSQL', 'React', 'FastAPI', 'Docker'],
    metrics: {
      accuracy: 87,
      latency: 95,
      reduction: 40,
    },
  },
  {
    id: 2,
    number: '02',
    title: 'Quantitative Trading Infrastructure',
    domain: 'Quantitative Research × Full-Stack',
    challenge: 'A research team needed to backtest trading strategies across 20+ years of market data, but their existing tools couldn\'t handle the computational load or provide the granularity required.',
    approach: 'Designed a distributed backtesting engine using event-driven architecture. Implemented vectorized calculations for portfolio optimization and risk metrics. Built a web interface for strategy visualization and parameter tuning.',
    outcome: 'Reduced backtest time from 8 hours to 12 minutes. Enabled researchers to iterate on strategies 40x faster, leading to the identification of 3 profitable edge cases.',
    technologies: ['Python', 'NumPy', 'Pandas', 'Next.js', 'Redis', 'AWS'],
    metrics: {
      speedup: 40,
      timeReduction: 98,
      strategies: 3,
    },
  },
  {
    id: 3,
    number: '03',
    title: 'Data Pipeline Architecture',
    domain: 'Data Analytics × Full-Stack',
    challenge: 'A healthcare analytics company was losing 15% of their data due to pipeline failures and couldn\'t trace issues across their multi-stage ETL process.',
    approach: 'Redesigned the pipeline with idempotent operations and comprehensive logging. Implemented a data quality framework that validates inputs at each stage. Built monitoring dashboards that surface anomalies in real-time.',
    outcome: 'Achieved 99.9% data reliability. Reduced debugging time from days to hours. The system now handles 50M+ records daily with automatic error recovery.',
    technologies: ['Python', 'Apache Airflow', 'PostgreSQL', 'Grafana', 'Kubernetes'],
    metrics: {
      reliability: 99.9,
      records: 50,
      timeReduction: 90,
    },
  },
]

export default function SelectedWork() {
  return (
    <section id="work" className="py-40 border-t border-neutral-200 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 data-grid opacity-20" />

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
              <div className="text-sm font-mono text-neutral-500 mb-4">03 / Selected Work</div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light leading-tight">
                Case studies from<br className="hidden sm:block" />recent projects
              </h2>
            </div>
            <div className="hidden lg:block text-right">
              <div className="text-6xl font-serif font-light text-neutral-200">03</div>
            </div>
          </div>
        </motion.div>

        {/* Case studies - Magazine style layout */}
        <div className="space-y-40">
          {caseStudies.map((study, index) => (
            <BlurReveal key={study.id}>
              <motion.article
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className={`grid lg:grid-cols-12 gap-8 lg:gap-12 p-8 rounded-2xl hover:bg-white/50 hover:shadow-xl transition-all duration-300 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
              {/* Left sidebar - Number, domain, metrics */}
              <div className={`lg:col-span-3 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <CardHover>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 1 ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="sticky top-32 space-y-8 group"
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.15 }}
                      className="text-6xl font-serif font-light text-neutral-200 leading-none group-hover:text-neutral-300 transition-colors duration-300"
                    >
                      {study.number}
                    </motion.div>
                    
                    <div className="space-y-4">
                      <motion.div
                        whileHover={{ x: 4 }}
                        className="text-xs font-mono text-neutral-500 uppercase tracking-wide transition-colors group-hover:text-neutral-700"
                      >
                        {study.domain}
                      </motion.div>
                      <motion.h3
                        whileHover={{ x: 4 }}
                        className="text-2xl font-serif font-light leading-tight transition-colors group-hover:text-neutral-700"
                      >
                        {study.title}
                      </motion.h3>
                    </div>

                  {/* Metrics display */}
                  <div className="pt-8 border-t border-neutral-200 space-y-6">
                    {Object.entries(study.metrics).map(([key, value]) => {
                      const getSuffix = () => {
                        if (key === 'reliability') return '%'
                        if (key === 'records') return 'M+'
                        if (key === 'timeReduction') return '%'
                        if (key === 'speedup') return 'x'
                        return ''
                      }
                      const getLabel = () => {
                        return key
                          .replace(/([A-Z])/g, ' $1')
                          .trim()
                          .split(' ')
                          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                          .join(' ')
                      }
                      return (
                        <motion.div
                          key={key}
                          whileHover={{ scale: 1.05, x: 4 }}
                          className="cursor-default"
                        >
                          <div className="text-xs font-mono text-neutral-500 mb-1 uppercase tracking-wide group-hover:text-neutral-700 transition-colors">
                            {getLabel()}
                          </div>
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="text-3xl font-serif font-light text-neutral-900 number-display group-hover:text-accent transition-colors"
                          >
                            {value}{getSuffix()}
                          </motion.div>
                        </motion.div>
                      )
                    })}
                  </div>

                  {/* Technologies */}
                  <div className="pt-8 border-t border-neutral-200">
                    <div className="text-xs font-mono text-neutral-500 mb-3 uppercase tracking-wide group-hover:text-neutral-700 transition-colors">
                      Technologies
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {study.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.1 + techIndex * 0.05 }}
                          whileHover={{ 
                            scale: 1.1, 
                            y: -2,
                            backgroundColor: '#f3f4f6',
                            borderColor: '#2563eb'
                          }}
                          className="px-3 py-1.5 bg-neutral-100 text-neutral-700 rounded-sm font-mono text-xs border border-neutral-200 cursor-default transition-colors"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
                </CardHover>
              </div>

              {/* Main content - Wide column */}
              <div className={`lg:col-span-9 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <CardHover>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 1 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                    className="space-y-10 max-w-4xl group"
                  >
                    {/* Challenge */}
                    <motion.div
                      whileHover={{ x: 8 }}
                      className="space-y-4 p-6 rounded-lg hover:bg-neutral-50 transition-colors"
                    >
                      <motion.h4
                        whileHover={{ x: 4 }}
                        className="text-xs font-mono text-neutral-500 uppercase tracking-[0.2em] group-hover:text-neutral-700 transition-colors"
                      >
                        Challenge
                      </motion.h4>
                      <p className="text-lg text-neutral-700 leading-relaxed group-hover:text-neutral-900 transition-colors">
                        {study.challenge}
                      </p>
                    </motion.div>

                    {/* Approach */}
                    <motion.div
                      whileHover={{ x: 8 }}
                      className="space-y-4 pt-8 border-t border-neutral-200 p-6 rounded-lg hover:bg-neutral-50 transition-colors"
                    >
                      <motion.h4
                        whileHover={{ x: 4 }}
                        className="text-xs font-mono text-neutral-500 uppercase tracking-[0.2em] group-hover:text-neutral-700 transition-colors"
                      >
                        Approach
                      </motion.h4>
                      <p className="text-lg text-neutral-700 leading-relaxed group-hover:text-neutral-900 transition-colors">
                        {study.approach}
                      </p>
                    </motion.div>

                    {/* Outcome */}
                    <motion.div
                      whileHover={{ x: 8 }}
                      className="space-y-4 pt-8 border-t border-neutral-200 p-6 rounded-lg hover:bg-neutral-50 transition-colors relative"
                    >
                      <motion.h4
                        whileHover={{ x: 4 }}
                        className="text-xs font-mono text-neutral-500 uppercase tracking-[0.2em] group-hover:text-neutral-700 transition-colors"
                      >
                        Outcome
                      </motion.h4>
                      <p className="text-lg text-neutral-700 leading-relaxed group-hover:text-neutral-900 transition-colors">
                        {study.outcome}
                      </p>
                      {/* Decorative accent on hover */}
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        className="absolute left-0 top-8 bottom-8 w-1 bg-accent origin-top"
                      />
                    </motion.div>
                  </motion.div>
                </CardHover>
              </div>
            </motion.article>
            </BlurReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
