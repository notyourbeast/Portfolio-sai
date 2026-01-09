'use client'

import { motion } from 'framer-motion'

interface DataVisualizationProps {
  data: number[]
  className?: string
}

export default function DataVisualization({ data, className = '' }: DataVisualizationProps) {
  const maxValue = Math.max(...data)
  
  return (
    <div className={`flex items-end gap-1 h-24 ${className}`}>
      {data.map((value, index) => {
        const height = (value / maxValue) * 100
        return (
          <motion.div
            key={index}
            initial={{ height: 0 }}
            whileInView={{ height: `${height}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 bg-neutral-900 min-w-[4px]"
          />
        )
      })}
    </div>
  )
}

