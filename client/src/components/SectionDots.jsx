import React from 'react'
import { motion } from 'framer-motion'

export default function SectionDots({ sections, activeSection }) {
  const scrollTo = (id) => {
    document.querySelector(`[data-section="${id}"]`)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
      {sections.map(section => (
        <motion.button
          key={section}
          onClick={() => scrollTo(section)}
          className={`nav-dot ${activeSection === section ? 'active' : ''}`}
          whileHover={{ scale: 1.5 }}
          title={section.toUpperCase()}
        />
      ))}
    </div>
  )
}
