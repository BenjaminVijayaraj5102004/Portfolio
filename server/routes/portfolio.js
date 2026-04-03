const express = require('express');
const router = express.Router();

// Portfolio data (can be moved to MongoDB later)
const portfolioData = {
  hero: {
    name: "Benjamin Vijayaraj",
    title: "AI Engineer & Full Stack Developer",
    subtitle: "Building the future with Agentic AI & Modern Tech",
    tagline: "Swing through my work ↓"
  },
  about: {
    university: "Vellore Institute of Technology - AP",
    cgpa: 7.77,
    year: "B.Tech Computer Science",
    description: "Passionate developer at VIT-AP with a focus on Agentic AI systems, automation pipelines, and full-stack development. I build intelligent tools that bridge the gap between human intent and machine execution.",
    location: "Andhra Pradesh, India"
  },
  skills: [
    { name: "Python", category: "Languages", level: 90, icon: "🐍" },
    { name: "Java", category: "Languages", level: 80, icon: "☕" },
    { name: "Agentic AI", category: "AI/ML", level: 88, icon: "🤖" },
    { name: "MCP", category: "AI/ML", level: 85, icon: "🔗" },
    { name: "n8n", category: "Automation", level: 82, icon: "⚡" },
    { name: "PostgreSQL", category: "Database", level: 78, icon: "🐘" }
  ],
  tools: [
    { name: "Claude Code", description: "AI-powered coding assistant for complex tasks", icon: "🧠" },
    { name: "Codex", description: "OpenAI's code generation and completion model", icon: "💡" }
  ],
  projects: [
    {
      id: 1,
      title: "Agentic AI Pipeline",
      description: "[ PLACEHOLDER ] Advanced multi-agent orchestration system built with MCP and n8n for automated workflows",
      tech: ["Python", "MCP", "n8n", "PostgreSQL"],
      github: "https://github.com/BenjaminVijayaraj5102004",
      live: "",
      status: "placeholder"
    },
    {
      id: 2,
      title: "AI Automation Tool",
      description: "[ PLACEHOLDER ] Intelligent automation platform leveraging Claude Code for smart task execution",
      tech: ["Python", "Agentic AI", "Claude Code"],
      github: "https://github.com/BenjaminVijayaraj5102004",
      live: "",
      status: "placeholder"
    },
    {
      id: 3,
      title: "Database Optimizer",
      description: "[ PLACEHOLDER ] PostgreSQL performance tuning tool with AI-driven query optimization",
      tech: ["PostgreSQL", "Python", "Java"],
      github: "https://github.com/BenjaminVijayaraj5102004",
      live: "",
      status: "placeholder"
    },
    {
      id: 4,
      title: "Your Project Here",
      description: "[ PLACEHOLDER ] Add your project details here. Connect to GitHub for live data.",
      tech: ["Your Tech Stack"],
      github: "https://github.com/BenjaminVijayaraj5102004",
      live: "",
      status: "placeholder"
    }
  ],
  contact: {
    github: "https://github.com/BenjaminVijayaraj5102004",
    email: "[ YOUR EMAIL ]",
    linkedin: "[ YOUR LINKEDIN ]",
    twitter: "[ YOUR TWITTER ]"
  }
};

router.get('/', (req, res) => {
  res.json(portfolioData);
});

router.get('/projects', (req, res) => {
  res.json(portfolioData.projects);
});

router.get('/skills', (req, res) => {
  res.json(portfolioData.skills);
});

module.exports = router;
