import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import LoadingScreen from './components/LoadingScreen'
import Navigation from './components/Navigation'
import SpiderManWorld from './components/SpiderManWorld'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import SkillsSection from './components/sections/SkillsSection'
import ProjectsSection from './components/sections/ProjectsSection'
import ToolsSection from './components/sections/ToolsSection'
import ContactSection from './components/sections/ContactSection'
import SectionDots from './components/SectionDots'
import ScanLine from './components/ScanLine'

const SECTIONS = ['hero', 'about', 'skills', 'projects', 'tools', 'contact']

export default function App() {
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState('hero')
  const [spideyProgress, setSpideyProgress] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollTop / docHeight
      setSpideyProgress(progress)

      // Determine active section
      const sections = document.querySelectorAll('[data-section]')
      sections.forEach(section => {
        const rect = section.getBoundingClientRect()
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          setActiveSection(section.dataset.section)
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (loading) return <LoadingScreen />

  return (
    <Router>
      <div className="relative min-h-screen bg-spidey-darker overflow-x-hidden">
        <ScanLine />
        
        {/* 3D Three.js Background World */}
        <div className="three-container">
          <SpiderManWorld scrollProgress={spideyProgress} activeSection={activeSection} />
        </div>

        {/* Navigation */}
        <Navigation activeSection={activeSection} sections={SECTIONS} />

        {/* Section Navigation Dots */}
        <SectionDots sections={SECTIONS} activeSection={activeSection} />

        {/* Portfolio Content Sections */}
        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ToolsSection />
          <ContactSection />
        </main>
      </div>
    </Router>
  )
}
