'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  ExternalLink, 
  GitBranch, 
  Code, 
  Database, 
  Cpu,
  ArrowRight,
  Box
} from 'lucide-react';

interface ProjectDetail {
  title: string;
  subtitle: string;
  problem: string;
  approach: string;
  tech: string[];
  architecture: {
    title: string;
    items: string[];
  }[];
  pipeline: string[];
}

const projectsData: ProjectDetail[] = [
  {
    title: 'BOI',
    subtitle: 'AI Desktop Automation System',
    problem: 'Users needed hands-free control of desktop applications using voice commands',
    approach: 'Implemented speech recognition with intent detection using transformers',
    tech: ['Python', 'Speech Recognition', 'Transformers', 'NLP', 'Automation'],
    architecture: [
      { title: 'Speech Processing', items: ['Whisper Model', 'Audio Preprocessing', 'VAD'] },
      { title: 'NLP Engine', items: ['Intent Classification', 'Entity Extraction', 'Transformer LM'] },
      { title: 'Action Layer', items: ['Desktop Control', 'API Integration', 'Feedback Loop'] },
    ],
    pipeline: ['Voice Input', 'Speech-to-Text', 'Intent Detection', 'Action Planning', 'Execution', 'User Feedback']
  },
  {
    title: 'InOneBoxx',
    subtitle: 'AI Productivity Platform',
    problem: 'Productivity tools scattered across multiple platforms needed consolidation',
    approach: 'Built unified AI platform with hundreds of integrated tools and smart routing',
    tech: ['React', 'Python', 'OpenAI API', 'FastAPI', 'PostgreSQL'],
    architecture: [
      { title: 'Frontend', items: ['React 18', 'TypeScript', 'Framer Motion'] },
      { title: 'Backend', items: ['FastAPI', 'REST APIs', 'WebSocket'] },
      { title: 'AI Layer', items: ['OpenAI GPT', 'LangChain', 'Vector DB'] },
      { title: 'Data', items: ['PostgreSQL', 'Redis Cache', 'ETL Pipelines'] },
    ],
    pipeline: ['User Request', 'Smart Routing', 'AI Processing', 'Tool Integration', 'Result Aggregation', 'Response']
  },
  {
    title: 'CNN Dog vs Cat Classifier',
    subtitle: 'Deep Learning Computer Vision',
    problem: 'Binary image classification task with limited training data',
    approach: 'Custom CNN architecture with data augmentation and transfer learning',
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy'],
    architecture: [
      { title: 'Data Pipeline', items: ['Image Loading', 'Augmentation', 'Normalization'] },
      { title: 'Model Architecture', items: ['Custom CNN', 'Batch Norm', 'Dropout'] },
      { title: 'Training', items: ['Transfer Learning', 'Hyperparameter Tuning', 'Early Stopping'] },
    ],
    pipeline: ['Image Input', 'Preprocessing', 'Feature Extraction', 'Classification', 'Output']
  },
  {
    title: 'AI Interview Monitoring System',
    subtitle: 'Computer Vision for Proctoring',
    problem: 'Remote interviews needed automated candidate monitoring and gaze detection',
    approach: 'OpenCV-based system with real-time face detection and eye tracking',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'Deep Learning', 'Real-time Processing'],
    architecture: [
      { title: 'Detection', items: ['Face Detection', 'Landmark Localization', 'Pose Estimation'] },
      { title: 'Analysis', items: ['Gaze Tracking', 'Face Orientation', 'Expression Recognition'] },
      { title: 'Monitoring', items: ['Multi-face Tracking', 'Alert System', 'Logging'] },
    ],
    pipeline: ['Video Stream', 'Face Detection', 'Landmark Extraction', 'Gaze Analysis', ' anomaly Detection', 'Alert']
  }
];

export default function ProjectExplorationMode() {
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  const toggleProject = (index: number) => {
    setExpandedProject(expandedProject === index ? null : index);
  };

  return (
    <div className="space-y-4">
      <p className="text-ai-text-muted text-sm mb-4">
        Click on a project to explore its architecture and technical details
      </p>

      {projectsData.map((project, index) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-ai-dark border border-ai-border rounded-xl overflow-hidden"
        >
          {/* Project Header */}
          <button
            onClick={() => toggleProject(index)}
            className="w-full p-4 flex items-center justify-between hover:bg-ai-dark-secondary/50 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-ai-accent/10 rounded-lg">
                <Box className="w-5 h-5 text-ai-accent" />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-ai-text">{project.title}</h3>
                <p className="text-sm text-ai-accent">{project.subtitle}</p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: expandedProject === index ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-5 h-5 text-ai-text-muted" />
            </motion.div>
          </button>

          {/* Expanded Content */}
          <AnimatePresence>
            {expandedProject === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="px-4 pb-4 border-t border-ai-border">
                  {/* Problem & Approach */}
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <p className="text-xs font-mono text-ai-text-muted mb-2">PROBLEM</p>
                      <p className="text-sm text-ai-text">{project.problem}</p>
                    </div>
                    <div>
                      <p className="text-xs font-mono text-ai-text-muted mb-2">AI/ML APPROACH</p>
                      <p className="text-sm text-ai-text">{project.approach}</p>
                    </div>
                  </div>

                  {/* Architecture Diagram */}
                  <div className="mt-6">
                    <p className="text-xs font-mono text-ai-accent mb-3">SYSTEM ARCHITECTURE</p>
                    <div className="grid md:grid-cols-3 gap-4">
                      {project.architecture.map((arch, idx) => (
                        <div key={idx} className="bg-ai-dark-secondary rounded-lg p-3 border border-ai-border">
                          <p className="text-xs font-semibold text-ai-text mb-2">{arch.title}</p>
                          <ul className="space-y-1">
                            {arch.items.map((item, i) => (
                              <li key={i} className="flex items-center text-xs text-ai-text-muted">
                                <Code className="w-3 h-3 text-ai-accent mr-2" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pipeline */}
                  <div className="mt-6">
                    <p className="text-xs font-mono text-ai-accent mb-3">PROCESSING PIPELINE</p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      {project.pipeline.map((step, idx) => (
                        <React.Fragment key={step}>
                          <span 
                            className="px-3 py-1 bg-ai-accent/10 text-ai-accent text-xs font-mono rounded"
                          >
                            {step}
                          </span>
                          {idx < project.pipeline.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-ai-text-muted" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mt-6">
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

                  {/* Links */}
                  <div className="mt-4 pt-4 border-t border-ai-border flex justify-end">
                    <a 
                      href="https://github.com/VATSALVARSHNEY108"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-sm text-ai-accent hover:underline"
                    >
                      <GitBranch className="w-4 h-4" />
                      <span>View Source</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}

