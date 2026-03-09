 'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Navigation, 
  X, 
  ChevronRight, 
  ChevronLeft,
  Play,
  Pause,
  MapPin,
  Sparkles,
  Bot,
  Cpu,
  Code,
  Users,
  Mail
} from 'lucide-react';

interface TourStep {
  id: string;
  title: string;
  description: string;
  section: string;
  icon: React.ReactNode;
  highlights: string[];
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'hero',
    title: 'Welcome to My Portfolio',
    description: "I'm Vatsal Varshney, an AI/ML Engineer and Chief Developer Officer at Skillkug. This interactive tour will guide you through my work and expertise.",
    section: 'hero',
    icon: <Sparkles className="w-6 h-6" />,
    highlights: ['AI/ML Engineer', 'Chief Developer Officer', 'Building Intelligent Systems']
  },
  {
    id: 'ai-systems',
    title: 'AI Systems Built',
    description: 'I have built various AI systems including automation platforms, computer vision models, transformer-based NLP systems, and end-to-end ML platforms.',
    section: 'ai-systems',
    icon: <Bot className="w-6 h-6" />,
    highlights: ['AI Automation', 'Computer Vision', 'Transformers', 'ML Platforms']
  },
  {
    id: 'projects',
    title: 'Research Projects',
    description: 'My projects include BOI (Desktop Automation), InOneBoxx (AI Productivity Platform), CNN Classifiers, and AI Interview Monitoring Systems.',
    section: 'projects',
    icon: <Code className="w-6 h-6" />,
    highlights: ['BOI - Voice Automation', 'InOneBoxx - AI Platform', 'Computer Vision Projects']
  },
  {
    id: 'dashboard',
    title: 'Developer Dashboard',
    description: 'Real-time statistics from coding platforms showing my problem-solving skills across LeetCode (650+ problems), Codeforces, and GitHub.',
    section: 'dashboard',
    icon: <Cpu className="w-6 h-6" />,
    highlights: ['650+ LeetCode Problems', 'Expert on Codeforces', '30+ GitHub Repos']
  },
  {
    id: 'research',
    title: 'Research & Learning',
    description: 'Continuous learning in Transformers (85%), Reinforcement Learning (75%), Generative Models (80%), and Computer Vision (90%).',
    section: 'research',
    icon: <Sparkles className="w-6 h-6" />,
    highlights: ['Transformers', 'RL', 'GANs & Diffusion', 'CNNs']
  },
  {
    id: 'leadership',
    title: 'Leadership Experience',
    description: 'As CDO at Skillkug, I lead development architecture, design intelligent systems, and build high-performing AI-focused teams.',
    section: 'leadership',
    icon: <Users className="w-6 h-6" />,
    highlights: ['Technical Strategy', 'ML Pipelines', 'Team Leadership']
  },
  {
    id: 'contact',
    title: 'Get In Touch',
    description: 'Feel free to reach out for AI projects, collaborations, or discussions about machine learning opportunities.',
    section: 'contact',
    icon: <Mail className="w-6 h-6" />,
    highlights: ['vatsal.varshney108@gmail.com', 'GitHub', 'LinkedIn']
  }
];

export default function AIGuidedTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying || !isOpen) return;

    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= TOUR_STEPS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying, isOpen]);

  const goToStep = (step: number) => {
    setCurrentStep(step);
  };

  const nextStep = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleStepClick = (step: TourStep) => {
    scrollToSection(step.section);
  };

  return (
    <>
      {/* Tour Toggle Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 left-6 z-50 flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-ai-accent to-ai-accent-secondary text-ai-dark rounded-full shadow-lg hover:shadow-ai-accent/50 transition-all"
        >
          <Navigation className="w-5 h-5" />
          <span className="font-semibold">AI Tour</span>
        </motion.button>
      )}

      {/* Tour Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed top-20 left-6 z-50 w-80 bg-ai-dark-secondary border border-ai-border rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-ai-accent/20 to-ai-accent-secondary/20 p-4 border-b border-ai-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Navigation className="w-5 h-5 text-ai-accent" />
                  <span className="font-semibold text-ai-text">AI Guided Tour</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-ai-border rounded-lg transition-colors"
                >
                  <X className="w-4 h-4 text-ai-text-muted" />
                </button>
              </div>
            </div>

            {/* Progress Dots */}
            <div className="px-4 py-3 border-b border-ai-border flex items-center justify-between">
              <div className="flex items-center space-x-1">
                {TOUR_STEPS.map((step, idx) => (
                  <button
                    key={step.id}
                    onClick={() => goToStep(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === currentStep 
                        ? 'bg-ai-accent w-4' 
                        : idx < currentStep 
                          ? 'bg-green-400' 
                          : 'bg-ai-border'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-ai-text-muted">
                {currentStep + 1} / {TOUR_STEPS.length}
              </span>
            </div>

            {/* Current Step Content */}
            <div className="p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-ai-accent/20 rounded-lg text-ai-accent">
                      {TOUR_STEPS[currentStep].icon}
                    </div>
                    <h3 className="font-semibold text-ai-text">{TOUR_STEPS[currentStep].title}</h3>
                  </div>

                  <p className="text-sm text-ai-text-muted leading-relaxed">
                    {TOUR_STEPS[currentStep].description}
                  </p>

                  <div className="space-y-2">
                    <p className="text-xs font-mono text-ai-accent">HIGHLIGHTS</p>
                    <div className="flex flex-wrap gap-2">
                      {TOUR_STEPS[currentStep].highlights.map((highlight, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-ai-dark border border-ai-border rounded text-xs text-ai-text-muted"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={prevStep}
                      disabled={currentStep === 0}
                      className="flex items-center space-x-1 px-3 py-2 bg-ai-dark border border-ai-border rounded-lg text-ai-text-muted hover:text-ai-text hover:border-ai-accent/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span className="text-sm">Prev</span>
                    </button>

                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="flex items-center space-x-1 px-3 py-2 bg-ai-accent/10 border border-ai-accent/30 rounded-lg text-ai-accent hover:bg-ai-accent/20 transition-colors"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      <span className="text-sm">{isPlaying ? 'Pause' : 'Auto'}</span>
                    </button>

                    <button
                      onClick={nextStep}
                      disabled={currentStep === TOUR_STEPS.length - 1}
                      className="flex items-center space-x-1 px-3 py-2 bg-ai-accent text-ai-dark rounded-lg hover:bg-ai-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <span className="text-sm font-semibold">Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Quick Jump */}
                  <div className="pt-2 border-t border-ai-border">
                    <p className="text-xs text-ai-text-muted mb-2">QUICK JUMP</p>
                    <div className="grid grid-cols-2 gap-2">
                      {TOUR_STEPS.map((step) => (
                        <button
                          key={step.id}
                          onClick={() => handleStepClick(step)}
                          className={`text-xs px-2 py-1 rounded text-left truncate ${
                            step.id === TOUR_STEPS[currentStep].id
                              ? 'bg-ai-accent/20 text-ai-accent border border-ai-accent/30'
                              : 'bg-ai-dark border border-ai-border text-ai-text-muted hover:text-ai-text'
                          }`}
                        >
                          {step.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

