import React, { useState } from 'react'
import { motion } from 'framer-motion'

const SKILLS = [
  { name: 'Python', level: 90, category: 'Language', icon: '🐍', color: '#3572A5' },
  { name: 'Agentic AI', level: 88, category: 'AI/ML', icon: '🤖', color: '#CC0000' },
  { name: 'MCP', level: 85, category: 'AI/ML', icon: '🔗', color: '#FF6B35' },
  { name: 'n8n', level: 82, category: 'Automation', icon: '⚡', color: '#EA4B71' },
  { name: 'PostgreSQL', level: 78, category: 'Database', icon: '🐘', color: '#336791' },
  { name: 'Java', level: 80, category: 'Language', icon: '☕', color: '#B07219' },
]

const CATEGORIES = ['All', 'Language', 'AI/ML', 'Automation', 'Database']

export default function SkillsSection() {
  const [filter, setFilter] = useState('All')
  const filtered = filter === 'All' ? SKILLS : SKILLS.filter(s => s.category === filter)

  return (
    <section data-section="skills" className="relative min-h-screen flex items-center py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 pointer-events-none" />
      <div className="content-section max-w-6xl mx-auto px-6 w-full">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono text-red-700 text-sm tracking-widest">02.</span>
            <h2 className="font-display text-5xl md:text-6xl text-white tracking-widest">SKILLS</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-red-900/60 to-transparent" />
          </div>
        </motion.div>

        {/* Filter tabs */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`font-mono text-xs tracking-widest px-4 py-2 rounded-full border transition-all duration-300 ${filter === cat
                ? 'bg-red-900/50 border-red-700 text-red-300' : 'border-white/10 text-gray-600 hover:border-white/20 hover:text-gray-400'}`}>
              {cat.toUpperCase()}
            </button>
          ))}
        </motion.div>

        {/* Skill bars */}
        <div className="space-y-4">
          {filtered.map((skill, i) => (
            <motion.div key={skill.name}
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="portfolio-overlay p-5 group hover:bg-white/3 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <div>
                    <div className="font-display text-xl text-white tracking-wide">{skill.name}</div>
                    <div className="font-mono text-xs tracking-widest" style={{ color: skill.color }}>{skill.category}</div>
                  </div>
                </div>
                <div className="font-display text-3xl text-white/30 group-hover:text-white/60 transition-colors">
                  {skill.level}%
                </div>
              </div>
              <div className="h-1 bg-gray-900 rounded-full overflow-hidden">
                <motion.div className="h-full rounded-full skill-bar-fill"
                  style={{ background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})` }}
                  initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: i * 0.1 + 0.3 }} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Spider web decoration */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="mt-12 text-center font-mono text-xs text-gray-800 tracking-widest">
          // ALWAYS LEARNING · ALWAYS BUILDING //
        </motion.div>
      </div>
    </section>
  )
}
