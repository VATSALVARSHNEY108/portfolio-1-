'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useAnimation } from 'framer-motion'
import { 
  Brain, 
  Cpu, 
  Network, 
  Sparkles, 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink,
  ArrowRight,
  Code,
  Trophy,
  TrendingUp,
  Users,
  Layers,
  Bot,
  Eye,
  MessageSquare,
  Box,
  Activity,
  Terminal,
  Cpu as CpuIcon
} from 'lucide-react'

// Import new AI components
import AIChatAssistant from '@/components/AIChatAssistant'
import NeuralNetworkVisualization from '@/components/NeuralNetworkVisualization'
import AITerminal from '@/components/AITerminal'
import ModelTrainingSimulation from '@/components/ModelTrainingSimulation'
import DataFlowAnimation from '@/components/DataFlowAnimation'
import ProjectExplorationMode from '@/components/ProjectExplorationMode'
import AIGuidedTour from '@/components/AIGuidedTour'

// Section Wrapper Component
function Section({ id, children, className = '' }: { id: string; children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const controls = useAnimation()

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [isInView, controls])

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
      }}
      className={`py-20 px-4 md:px-8 lg:px-16 ${className}`}
    >
      {children}
    </motion.section>
  )
}

// Navbar Component
function Navbar() {
  const [scrolled, setScrolled] = React.useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'AI Systems', href: '#ai-systems' },
    { name: 'Projects', href: '#projects' },
    { name: 'Dashboard', href: '#dashboard' },
    { name: 'Research', href: '#research' },
    { name: 'Leadership', href: '#leadership' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-ai-dark/90 backdrop-blur-md border-b border-ai-border' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-ai-accent" />
            <span className="font-mono font-bold text-xl text-ai-text">Vatsal</span>
          </a>
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a 
                key={item.name}
                href={item.href}
                className="text-sm font-mono text-ai-text-muted hover:text-ai-accent transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>
          <a 
            href="#contact"
            className="hidden md:inline-flex items-center px-4 py-2 bg-ai-accent/10 border border-ai-accent/30 rounded-lg text-ai-accent font-mono text-sm hover:bg-ai-accent/20 transition-colors"
          >
          </a>
        </div>
      </div>
    </nav>
  )
}

// Hero Section
function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-ai-accent/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-ai-accent-secondary/10 rounded-full blur-3xl animate-pulse-slow" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 bg-ai-dark-secondary border border-ai-border rounded-full mb-8">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
            <span className="font-mono text-sm text-ai-text-muted">Available for AI Projects</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="text-ai-text">Vatsal</span>{' '}
            <span className="gradient-text">Varshney</span>
          </h1>
          
          <p className="text-2xl md:text-3xl font-mono text-ai-text-muted mb-4">
            AI / Machine Learning Engineer
          </p>

          <p className="text-lg text-ai-text-muted mb-2">
            Chief Developer Officer at <span className="text-ai-accent">Skillkug</span>
          </p>

          <p className="text-xl text-ai-text mb-8 max-w-2xl mx-auto">
            Building intelligent systems, automation platforms, and deep learning models.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a 
              href="#ai-systems"
              className="inline-flex items-center px-6 py-3 bg-ai-accent text-ai-dark font-semibold rounded-lg hover:bg-ai-accent/90 transition-colors"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              View AI Systems
            </a>
            <a 
              href="#projects"
              className="inline-flex items-center px-6 py-3 bg-ai-dark-secondary border border-ai-border text-ai-text rounded-lg hover:border-ai-accent/50 transition-colors"
            >
              <Box className="w-5 h-5 mr-2" />
              Projects
            </a>
            <a 
              href="#dashboard"
              className="inline-flex items-center px-6 py-3 bg-ai-dark-secondary border border-ai-border text-ai-text rounded-lg hover:border-ai-accent/50 transition-colors"
            >
              <Activity className="w-5 h-5 mr-2" />
              Developer Dashboard
            </a>
            <a 
              href="https://github.com/VATSALVARSHNEY108"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-ai-dark-secondary border border-ai-border text-ai-text rounded-lg hover:border-ai-accent/50 transition-colors"
            >
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </a>
          </div>

          {/* Tech stack badges */}
          <div className="flex flex-wrap justify-center gap-3">
            {['Machine Learning', 'Deep Learning', 'Reinforcement Learning', 'Transformers', 'Generative AI'].map((tech) => (
              <span 
                key={tech}
                className="px-4 py-2 bg-ai-dark-secondary border border-ai-border rounded-full font-mono text-sm text-ai-text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-ai-border rounded-full flex justify-center pt-2">
          <motion.div 
            className="w-1 h-2 bg-ai-accent rounded-full"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}

// AI Systems Section
function AISystems() {
  const systems = [
    {
      icon: Bot,
      title: 'AI Automation Systems',
      description: 'Intelligent workflow automation with speech recognition and intent detection',
      pipeline: ['User Input', 'Speech Recognition', 'NLP Processing', 'Action Execution', 'Result Output']
    },
    {
      icon: Eye,
      title: 'Computer Vision Models',
      description: 'Deep learning models for image classification, object detection, and visual analysis',
      pipeline: ['Image Input', 'Preprocessing', 'CNN Feature Extraction', 'Model Inference', 'Classification Output']
    },
    {
      icon: MessageSquare,
      title: 'Transformer-based Models',
      description: 'State-of-the-art transformer architectures for NLP and sequence modeling',
      pipeline: ['Text Input', 'Tokenization', 'Attention Mechanism', 'Model Processing', 'Generated Output']
    },
    {
      icon: Layers,
      title: 'AI Platforms & Tools',
      description: 'End-to-end AI platforms with integrated ML pipelines and deployment tools',
      pipeline: ['Data Ingestion', 'Feature Engineering', 'Model Training', 'API Deployment', 'Monitoring']
    }
  ]

  return (
    <Section id="ai-systems" className="bg-ai-dark-secondary/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">AI Systems</span> Built
          </h2>
          <p className="text-ai-text-muted max-w-2xl mx-auto">
            Engineering intelligent systems from data ingestion to production deployment
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {systems.map((system, index) => (
            <motion.div
              key={system.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-hover bg-ai-dark border border-ai-border rounded-xl p-6"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="p-3 bg-ai-accent/10 rounded-lg">
                  <system.icon className="w-6 h-6 text-ai-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-ai-text mb-2">{system.title}</h3>
                  <p className="text-ai-text-muted text-sm">{system.description}</p>
                </div>
              </div>

              {/* Pipeline visualization */}
              <div className="mt-6 p-4 bg-ai-dark-secondary rounded-lg border border-ai-border">
                <p className="text-xs font-mono text-ai-text-muted mb-3">SYSTEM PIPELINE</p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {system.pipeline.map((step, i) => (
                    <React.Fragment key={step}>
                      <span className="px-3 py-1 bg-ai-accent/10 text-ai-accent text-xs font-mono rounded">
                        {step}
                      </span>
                      {i < system.pipeline.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-ai-text-muted" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

// Projects Section
function Projects() {
  const projects = [
    {
      title: 'BOI',
      subtitle: 'AI Desktop Automation System',
      problem: 'Users needed hands-free control of desktop applications using voice commands',
      approach: 'Implemented speech recognition with intent detection using transformers',
      tech: ['Python', 'Speech Recognition', 'Transformers', 'NLP', 'Automation'],
      link: 'https://github.com/VATSALVARSHNEY108'
    },
    {
      title: 'InOneBoxx',
      subtitle: 'AI Productivity Platform',
      problem: 'Productivity tools scattered across multiple platforms needed consolidation',
      approach: 'Built unified AI platform with hundreds of integrated tools and smart routing',
      tech: ['React', 'Python', 'OpenAI API', 'FastAPI', 'PostgreSQL'],
      link: 'https://github.com/VATSALVARSHNEY108'
    },
    {
      title: 'CNN Dog vs Cat Classifier',
      subtitle: 'Deep Learning Computer Vision',
      problem: 'Binary image classification task with limited training data',
      approach: 'Custom CNN architecture with data augmentation and transfer learning',
      tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy'],
      link: 'https://github.com/VATSALVARSHNEY108'
    },
    {
      title: 'AI Interview Monitoring System',
      subtitle: 'Computer Vision for Proctoring',
      problem: 'Remote interviews needed automated candidate monitoring and gaze detection',
      approach: 'OpenCV-based system with real-time face detection and eye tracking',
      tech: ['Python', 'OpenCV', 'MediaPipe', 'Deep Learning', 'Real-time Processing'],
      link: 'https://github.com/VATSALVARSHNEY108'
    }
  ]

  return (
    <Section id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Research <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-ai-text-muted max-w-2xl mx-auto">
            Real-world AI systems with technical depth and architectural thinking
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-hover bg-ai-dark border border-ai-border rounded-xl overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-ai-text">{project.title}</h3>
                    <p className="text-ai-accent text-sm">{project.subtitle}</p>
                  </div>
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-ai-accent/10 rounded-lg transition-colors"
                  >
                    <ExternalLink className="w-5 h-5 text-ai-text-muted" />
                  </a>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-mono text-ai-text-muted mb-1">PROBLEM</p>
                    <p className="text-sm text-ai-text">{project.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-mono text-ai-text-muted mb-1">AI/ML APPROACH</p>
                    <p className="text-sm text-ai-text">{project.approach}</p>
                  </div>
                  <div>
                    <p className="text-xs font-mono text-ai-text-muted mb-2">TECHNOLOGIES</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span 
                          key={t}
                          className="px-2 py-1 bg-ai-accent/10 text-ai-accent text-xs rounded"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

// Developer Dashboard Section
function DeveloperDashboard() {
const [leetcodeData, setLeetcodeData] = useState<{
    problems: number;
    easy: number;
    medium: number;
    hard: number;
    rating: number;
  } | null>(null);
  
  const [codeforcesData, setCodeforcesData] = useState<{
    rating: number;
    maxRating: number;
    rank: string;
    maxRank: string;
  } | null>(null);

  const [githubData, setGithubData] = useState<{
    publicRepos: number;
    followers: number;
    following: number;
  } | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch LeetCode data
        const leetcodeRes = await fetch('/api/leetcode');
        if (leetcodeRes.ok) {
          const lcData = await leetcodeRes.json();
          setLeetcodeData(lcData);
        }
      } catch (e) {
        console.error('Failed to fetch LeetCode data');
      }

      try {
        // Fetch Codeforces data
        const codeforcesRes = await fetch('/api/codeforces');
        if (codeforcesRes.ok) {
          const cfData = await codeforcesRes.json();
          setCodeforcesData(cfData);
        }
      } catch (e) {
        console.error('Failed to fetch Codeforces data');
      }

      try {
        // Fetch GitHub data
        const githubRes = await fetch('/api/github');
        if (githubRes.ok) {
          const ghData = await githubRes.json();
          setGithubData(ghData);
        }
      } catch (e) {
        console.error('Failed to fetch GitHub data');
      }
    };

    fetchData();
  }, []);

const stats = {
    leetcode: leetcodeData || {
      problems: 650,
      easy: 280,
      medium: 300,
      hard: 70,
      rating: 1850
    },
    codeforces: codeforcesData || {
      rating: 1450,
      maxRating: 1600,
      rank: 'Expert',
      maxRank: 'Master'
    },
    github: githubData || {
      repos: 30,
      contributions: 1200,
      stars: 150
    },
    linkedin: {
      followers: 6000
    }
  }

  return (
    <Section id="dashboard" className="bg-ai-dark-secondary/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Developer <span className="gradient-text">Dashboard</span>
          </h2>
          <p className="text-ai-text-muted max-w-2xl mx-auto">
            Real coding activity and platform statistics
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* LeetCode Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-ai-dark border border-ai-border rounded-xl p-6"
          >
            <div className="flex items-center mb-4">
              <Code className="w-6 h-6 text-ai-accent mr-2" />
              <h3 className="text-lg font-semibold">LeetCode</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-ai-text-muted text-sm">Problems Solved</span>
                <span className="text-ai-text font-mono font-bold">{stats.leetcode.problems}</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-green-400">Easy</span>
                  <span className="text-ai-text">{stats.leetcode.easy}</span>
                </div>
                <div className="w-full bg-ai-dark-secondary rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{ width: '43%' }} />
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-yellow-400">Medium</span>
                  <span className="text-ai-text">{stats.leetcode.medium}</span>
                </div>
                <div className="w-full bg-ai-dark-secondary rounded-full h-2">
                  <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '46%' }} />
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-red-400">Hard</span>
                  <span className="text-ai-text">{stats.leetcode.hard}</span>
                </div>
                <div className="w-full bg-ai-dark-secondary rounded-full h-2">
                  <div className="bg-red-400 h-2 rounded-full" style={{ width: '11%' }} />
                </div>
              </div>
              <div className="flex justify-between pt-2 border-t border-ai-border">
                <span className="text-ai-text-muted text-sm">Rating</span>
                <span className="text-ai-accent font-mono font-bold">{stats.leetcode.rating}</span>
              </div>
            </div>
          </motion.div>

          {/* Codeforces Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-ai-dark border border-ai-border rounded-xl p-6"
          >
            <div className="flex items-center mb-4">
              <Trophy className="w-6 h-6 text-purple-400 mr-2" />
              <h3 className="text-lg font-semibold">Codeforces</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-ai-text-muted text-sm">Current Rating</span>
                <span className="text-purple-400 font-mono font-bold">{stats.codeforces.rating}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ai-text-muted text-sm">Max Rating</span>
                <span className="text-ai-text font-mono font-bold">{stats.codeforces.maxRating}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ai-text-muted text-sm">Rank</span>
                <span className="text-ai-text font-mono font-bold">{stats.codeforces.rank}</span>
              </div>
              <div className="pt-3 border-t border-ai-border">
                <div className="flex items-center justify-center h-20">
                  <div className="text-center">
                    <p className="text-3xl font-bold gradient-text">{stats.codeforces.rating}</p>
                    <p className="text-xs text-ai-text-muted">Current Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* GitHub Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-ai-dark border border-ai-border rounded-xl p-6"
          >
            <div className="flex items-center mb-4">
              <Github className="w-6 h-6 text-ai-text mr-2" />
              <h3 className="text-lg font-semibold">GitHub</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-ai-text-muted text-sm">Repositories</span>
                <span className="text-ai-text font-mono font-bold">{stats.github.repos}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ai-text-muted text-sm">Contributions</span>
                <span className="text-green-400 font-mono font-bold">{stats.github.contributions}+</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ai-text-muted text-sm">Stars</span>
                <span className="text-yellow-400 font-mono font-bold">{stats.github.stars}</span>
              </div>
              <div className="pt-3 border-t border-ai-border">
                <a 
                  href="https://github.com/VATSALVARSHNEY108"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-ai-accent hover:underline"
                >
                  View Profile <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* LinkedIn Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-ai-dark border border-ai-border rounded-xl p-6"
          >
            <div className="flex items-center mb-4">
              <Linkedin className="w-6 h-6 text-blue-400 mr-2" />
              <h3 className="text-lg font-semibold">LinkedIn</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-ai-text-muted text-sm">Followers</span>
                <span className="text-blue-400 font-mono font-bold">{stats.linkedin.followers.toLocaleString()}</span>
              </div>
              <div className="pt-16 border-t border-ai-border">
                <a 
                  href="https://linkedin.com/in/vatsal-varshney"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-ai-accent hover:underline"
                >
                  View Profile <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}

// Research & Learning Section
function ResearchLearning() {
  const topics = [
    {
      icon: MessageSquare,
      title: 'Transformers',
      description: 'Attention mechanisms, BERT, GPT, and language model architectures',
      progress: 85
    },
    {
      icon: Network,
      title: 'Reinforcement Learning',
      description: 'Q-learning, Deep Q-Networks, Policy gradients, and agent training',
      progress: 75
    },
    {
      icon: Sparkles,
      title: 'Generative Models',
      description: 'GANs, VAEs, Diffusion models, and content generation',
      progress: 80
    },
    {
      icon: Eye,
      title: 'Computer Vision',
      description: 'CNNs, object detection, segmentation, and visual transformers',
      progress: 90
    }
  ]

  return (
    <Section id="research">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Research & <span className="gradient-text">Learning</span>
          </h2>
          <p className="text-ai-text-muted max-w-2xl mx-auto">
            Deep dive into advanced AI/ML topics and continuous learning
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {topics.map((topic, index) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-ai-dark border border-ai-border rounded-xl p-6"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-ai-accent-secondary/10 rounded-lg">
                  <topic.icon className="w-6 h-6 text-ai-accent-secondary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-ai-text mb-2">{topic.title}</h3>
                  <p className="text-sm text-ai-text-muted mb-4">{topic.description}</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-ai-text-muted">Proficiency</span>
                      <span className="text-ai-accent">{topic.progress}%</span>
                    </div>
                    <div className="w-full bg-ai-dark-secondary rounded-full h-2">
                      <motion.div 
                        className="bg-gradient-to-r from-ai-accent to-ai-accent-secondary h-2 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${topic.progress}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

// Leadership Section
function Leadership() {
  return (
    <Section id="leadership" className="bg-ai-dark-secondary/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Leadership <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-ai-dark border border-ai-border rounded-xl p-8"
        >
          <div className="flex items-center mb-6">
            <div className="p-4 bg-ai-accent/10 rounded-xl mr-4">
              <Users className="w-8 h-8 text-ai-accent" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-ai-text">Chief Developer Officer</h3>
              <p className="text-ai-accent text-lg">Skillkug</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <ArrowRight className="w-5 h-5 text-ai-accent mt-0.5 flex-shrink-0" />
              <p className="text-ai-text">Leading development architecture and technical strategy for AI-powered products</p>
            </div>
            <div className="flex items-start space-x-3">
              <ArrowRight className="w-5 h-5 text-ai-accent mt-0.5 flex-shrink-0" />
              <p className="text-ai-text">Designing and implementing intelligent systems and ML pipelines</p>
            </div>
            <div className="flex items-start space-x-3">
              <ArrowRight className="w-5 h-5 text-ai-accent mt-0.5 flex-shrink-0" />
              <p className="text-ai-text">Guiding engineering direction and best practices for scalable technology platforms</p>
            </div>
            <div className="flex items-start space-x-3">
              <ArrowRight className="w-5 h-5 text-ai-accent mt-0.5 flex-shrink-0" />
              <p className="text-ai-text">Building and leading high-performing development teams focused on AI innovation</p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}

// Contact Section
function Contact() {
  const socialLinks = [
    {
      icon: Github,
      name: 'GitHub',
      href: 'https://github.com/VATSALVARSHNEY108',
      color: 'hover:text-ai-text'
    },
    {
      icon: Linkedin,
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/vatsal-varshney',
      color: 'hover:text-blue-400'
    },
    {
      icon: Mail,
      name: 'Email',
      href: 'mailto:vatsal.varshney108@gmail.com',
      color: 'hover:text-red-400'
    }
  ]

  return (
    <Section id="contact">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="text-ai-text-muted mb-8 max-w-xl mx-auto">
Interested in collaborating on AI projects or discussing machine learning opportunities? Let&apos;s connect.
        </p>

        <div className="flex justify-center space-x-6 mb-12">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-4 bg-ai-dark border border-ai-border rounded-xl text-ai-text-muted transition-all hover:border-ai-accent/50 ${link.color}`}
            >
              <link.icon className="w-8 h-8" />
              <span className="block text-sm mt-2">{link.name}</span>
            </a>
          ))}
        </div>

        <div className="p-6 bg-ai-dark-secondary border border-ai-border rounded-xl">
          <p className="text-ai-text-muted mb-4">Prefer email?</p>
          <a 
            href="mailto:vatsal.varshney108@gmail.com"
            className="text-ai-accent hover:underline text-lg"
          >
            vatsal.varshney108@gmail.com
          </a>
        </div>
      </div>
    </Section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-ai-border">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-ai-text-muted text-sm">
          © {new Date().getFullYear()} Vatsal Varshney. Built with AI/ML Engineering passion.
        </p>
        <p className="text-ai-text-muted text-xs mt-2 font-mono">
          &ldquo;Building intelligent systems for tomorrow&rdquo;
        </p>
      </div>
    </footer>
  )
}

// Main Page Component
export default function Home() {
  return (
    <main className="min-h-screen bg-ai-dark">
      <Navbar />
      <Hero />
      
      {/* Interactive AI Features */}
      <Section id="interactive" className="bg-ai-dark-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              <span className="gradient-text">Interactive AI</span> Experiences
            </h2>
            <p className="text-ai-text-muted max-w-2xl mx-auto">
              Explore my portfolio through AI-powered interactions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Neural Network Visualization */}
            <div>
              <h3 className="text-lg font-semibold text-ai-text mb-4">Neural Network Visualization</h3>
              <NeuralNetworkVisualization />
            </div>

            {/* AI Terminal */}
            <div>
              <h3 className="text-lg font-semibold text-ai-text mb-4">AI Terminal</h3>
              <AITerminal />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            {/* Model Training Simulation */}
            <div>
              <h3 className="text-lg font-semibold text-ai-text mb-4">Model Training Simulation</h3>
              <ModelTrainingSimulation />
            </div>

            {/* Data Flow Animation */}
            <div>
              <h3 className="text-lg font-semibold text-ai-text mb-4">Data Pipeline Flow</h3>
              <DataFlowAnimation />
            </div>
          </div>
        </div>
      </Section>
      
      <AISystems />
      <Projects />
      
      {/* Project Exploration Mode */}
      <Section id="project-details">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Project <span className="gradient-text">Exploration</span>
            </h2>
            <p className="text-ai-text-muted max-w-2xl mx-auto">
              Click on any project to explore its architecture and technical details
            </p>
          </div>
          <ProjectExplorationMode />
        </div>
      </Section>
      
      <DeveloperDashboard />
      <ResearchLearning />
      <Leadership />
      <Contact />
      <Footer />
      
      {/* AI Chat Assistant - Floating */}
      <AIChatAssistant />
      
      {/* AI Guided Tour - Floating */}
      <AIGuidedTour />
    </main>
  )
}

