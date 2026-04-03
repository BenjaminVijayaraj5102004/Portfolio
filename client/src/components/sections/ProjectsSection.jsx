import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'

const PLACEHOLDER_PROJECTS = [
  {
    id: 1,
    title: 'Agentic AI Pipeline',
    description: '[ PLACEHOLDER ] Multi-agent orchestration system using MCP for tool calling and n8n for automation workflows. Connects LLMs with real-world actions.',
    tech: ['Python', 'MCP', 'n8n', 'PostgreSQL'],
    github: 'https://github.com/BenjaminVijayaraj5102004',
    live: '',
    status: 'placeholder',
    icon: '🤖'
  },
  {
    id: 2,
    title: 'AI Automation Tool',
    description: '[ PLACEHOLDER ] Intelligent automation platform that uses Claude Code and Codex for smart code generation and task orchestration.',
    tech: ['Python', 'Claude Code', 'Codex'],
    github: 'https://github.com/BenjaminVijayaraj5102004',
    live: '',
    status: 'placeholder',
    icon: '⚡'
  },
  {
    id: 3,
    title: 'PostgreSQL Optimizer',
    description: '[ PLACEHOLDER ] Database performance analysis tool with AI-driven query optimization and indexing recommendations using Python.',
    tech: ['PostgreSQL', 'Python', 'Java'],
    github: 'https://github.com/BenjaminVijayaraj5102004',
    live: '',
    status: 'placeholder',
    icon: '🐘'
  },
  {
    id: 4,
    title: '— Add Your Project —',
    description: '[ PLACEHOLDER ] This is where your next project goes. Update the portfolio API in server/routes/portfolio.js or connect GitHub API to pull live repos.',
    tech: ['Your Stack'],
    github: 'https://github.com/BenjaminVijayaraj5102004',
    live: '',
    status: 'placeholder',
    icon: '🚀'
  },
]

const TECH_COLORS = {
  Python: '#3572A5', MCP: '#FF6B35', n8n: '#EA4B71',
  PostgreSQL: '#336791', Java: '#B07219', 'Claude Code': '#CC0000',
  Codex: '#412991', 'Your Stack': '#555',
}

export default function ProjectsSection() {
  const [projects, setProjects] = useState(PLACEHOLDER_PROJECTS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/portfolio/projects')
      .then(res => { setProjects(res.data); setLoading(false) })
      .catch(() => { setProjects(PLACEHOLDER_PROJECTS); setLoading(false) })
  }, [])

  return (
    <section data-section="projects" className="relative min-h-screen flex items-center py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 pointer-events-none" />
      <div className="content-section max-w-6xl mx-auto px-6 w-full">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-red-700 text-sm tracking-widest">03.</span>
            <h2 className="font-display text-5xl md:text-6xl text-white tracking-widest">PROJECTS</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-red-900/60 to-transparent" />
          </div>
          <div className="mb-12 ml-12">
            <a href="https://github.com/BenjaminVijayaraj5102004" target="_blank" rel="noopener noreferrer"
              className="font-mono text-xs text-gray-600 hover:text-red-500 tracking-widest transition-colors">
              ↗ github.com/BenjaminVijayaraj5102004
            </a>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div key={project.id}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="portfolio-card portfolio-overlay p-6 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{project.icon}</span>
                  <div>
                    <h3 className="font-display text-xl text-white tracking-wide">{project.title}</h3>
                    {project.status === 'placeholder' && (
                      <span className="font-mono text-xs text-yellow-700 tracking-widest">PLACEHOLDER</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      className="text-gray-600 hover:text-white transition-colors p-1">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer"
                      className="text-gray-600 hover:text-red-500 transition-colors p-1">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed font-body flex-1 mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map(t => (
                  <span key={t} className="font-mono text-xs px-2 py-1 rounded border"
                    style={{ color: TECH_COLORS[t] || '#888', borderColor: `${TECH_COLORS[t] || '#333'}44`, background: `${TECH_COLORS[t] || '#333'}11` }}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-10 text-center">
          <a href="https://github.com/BenjaminVijayaraj5102004" target="_blank" rel="noopener noreferrer"
            className="btn-neon inline-block">
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
