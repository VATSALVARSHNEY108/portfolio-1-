'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ChevronRight, Zap } from 'lucide-react';

interface Command {
  input: string;
  output: React.ReactNode;
}

const COMMANDS: Record<string, React.ReactNode> = {
  help: (
    <div className="space-y-2">
      <p className="text-ai-accent">Available commands:</p>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <span className="text-ai-text-muted">about</span><span>- About Vatsal</span>
        <span className="text-ai-text-muted">skills</span><span>- Technical skills</span>
        <span className="text-ai-text-muted">projects</span><span>- Portfolio projects</span>
        <span className="text-ai-text-muted">ai-systems</span><span>- AI systems built</span>
        <span className="text-ai-text-muted">research</span><span>- Research areas</span>
        <span className="text-ai-text-muted">leadership</span><span>- Leadership experience</span>
        <span className="text-ai-text-muted">github</span><span>- GitHub profile</span>
        <span className="text-ai-text-muted">contact</span><span>- Contact information</span>
        <span className="text-ai-text-muted">clear</span><span>- Clear terminal</span>
        <span className="text-ai-text-muted">help</span><span>- Show this help</span>
      </div>
    </div>
  ),
  about: (
    <div className="space-y-2">
      <p className="text-lg font-bold gradient-text">Vatsal Varshney</p>
      <p className="text-ai-text">AI / Machine Learning Engineer</p>
      <p className="text-ai-text-muted">Chief Developer Officer at Skillkug</p>
      <p className="text-sm text-ai-text-muted mt-2">
        Building intelligent systems, automation platforms, and deep learning models.
        Specializing in Machine Learning, Deep Learning, Reinforcement Learning, Transformers, and Generative AI.
      </p>
    </div>
  ),
  skills: (
    <div className="space-y-3">
      <p className="text-ai-accent font-mono">TECHNICAL SKILLS</p>
      <div className="space-y-2">
        <div>
          <span className="text-ai-text">Machine Learning & Deep Learning</span>
          <div className="w-full bg-ai-dark-secondary rounded-full h-2 mt-1">
            <div className="bg-gradient-to-r from-ai-accent to-ai-accent-secondary h-2 rounded-full" style={{ width: '90%' }} />
          </div>
        </div>
        <div>
          <span className="text-ai-text">Transformers & NLP</span>
          <div className="w-full bg-ai-dark-secondary rounded-full h-2 mt-1">
            <div className="bg-gradient-to-r from-ai-accent to-ai-accent-secondary h-2 rounded-full" style={{ width: '85%' }} />
          </div>
        </div>
        <div>
          <span className="text-ai-text">Computer Vision</span>
          <div className="w-full bg-ai-dark-secondary rounded-full h-2 mt-1">
            <div className="bg-gradient-to-r from-ai-accent to-ai-accent-secondary h-2 rounded-full" style={{ width: '90%' }} />
          </div>
        </div>
        <div>
          <span className="text-ai-text">Python & TensorFlow</span>
          <div className="w-full bg-ai-dark-secondary rounded-full h-2 mt-1">
            <div className="bg-gradient-to-r from-ai-accent to-ai-accent-secondary h-2 rounded-full" style={{ width: '95%' }} />
          </div>
        </div>
        <div>
          <span className="text-ai-text">React & Full-Stack</span>
          <div className="w-full bg-ai-dark-secondary rounded-full h-2 mt-1">
            <div className="bg-gradient-to-r from-ai-accent to-ai-accent-secondary h-2 rounded-full" style={{ width: '80%' }} />
          </div>
        </div>
      </div>
    </div>
  ),
  projects: (
    <div className="space-y-4">
      <p className="text-ai-accent font-mono">PORTFOLIO PROJECTS</p>
      <div className="space-y-3">
        <div className="border border-ai-border rounded-lg p-3">
          <p className="text-ai-text font-bold">BOI - AI Desktop Automation</p>
          <p className="text-sm text-ai-text-muted">Voice-controlled automation using speech recognition & transformers</p>
          <p className="text-xs text-ai-accent mt-1">Python | Speech Recognition | Transformers | NLP</p>
        </div>
        <div className="border border-ai-border rounded-lg p-3">
          <p className="text-ai-text font-bold">InOneBoxx - AI Productivity Platform</p>
          <p className="text-sm text-ai-text-muted">Unified platform with hundreds of integrated AI tools</p>
          <p className="text-xs text-ai-accent mt-1">React | Python | OpenAI API | FastAPI</p>
        </div>
        <div className="border border-ai-border rounded-lg p-3">
          <p className="text-ai-text font-bold">CNN Dog vs Cat Classifier</p>
          <p className="text-sm text-ai-text-muted">Deep learning image classification with CNNs</p>
          <p className="text-xs text-ai-accent mt-1">TensorFlow | Keras | OpenCV</p>
        </div>
        <div className="border border-ai-border rounded-lg p-3">
          <p className="text-ai-text font-bold">AI Interview Monitoring System</p>
          <p className="text-sm text-ai-text-muted">Computer vision proctoring with face detection</p>
          <p className="text-xs text-ai-accent mt-1">OpenCV | MediaPipe | Deep Learning</p>
        </div>
      </div>
    </div>
  ),
  'ai-systems': (
    <div className="space-y-4">
      <p className="text-ai-accent font-mono">AI SYSTEMS BUILT</p>
      <div className="space-y-3">
        <div className="border border-ai-border rounded-lg p-3">
          <p className="text-ai-text font-bold">1. AI Automation Systems</p>
          <p className="text-sm text-ai-text-muted">Workflow automation with speech recognition & intent detection</p>
          <p className="text-xs text-ai-accent mt-1">Pipeline: Input → Speech → NLP → Action → Output</p>
        </div>
        <div className="border border-ai-border rounded-lg p-3">
          <p className="text-ai-text font-bold">2. Computer Vision Models</p>
          <p className="text-sm text-ai-text-muted">Image classification, object detection, visual analysis</p>
          <p className="text-xs text-ai-accent mt-1">Pipeline: Image → Preprocess → CNN → Inference → Output</p>
        </div>
        <div className="border border-ai-border rounded-lg p-3">
          <p className="text-ai-text font-bold">3. Transformer-based Models</p>
          <p className="text-sm text-ai-text-muted">State-of-the-art NLP and sequence modeling</p>
          <p className="text-xs text-ai-accent mt-1">Pipeline: Text → Tokenize → Attention → Process → Output</p>
        </div>
        <div className="border border-ai-border rounded-lg p-3">
          <p className="text-ai-text font-bold">4. AI Platforms & Tools</p>
          <p className="text-sm text-ai-text-muted">End-to-end ML pipelines and deployment</p>
          <p className="text-xs text-ai-accent mt-1">Pipeline: Data → Features → Train → Deploy → Monitor</p>
        </div>
      </div>
    </div>
  ),
  research: (
    <div className="space-y-3">
      <p className="text-ai-accent font-mono">RESEARCH AREAS</p>
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-ai-text">Transformers (BERT, GPT)</span>
          <span className="text-ai-accent">85%</span>
        </div>
        <div className="w-full bg-ai-dark-secondary rounded-full h-2">
          <div className="bg-ai-accent h-2 rounded-full" style={{ width: '85%' }} />
        </div>
        <div className="flex justify-between items-center mt-3">
          <span className="text-ai-text">Reinforcement Learning</span>
          <span className="text-ai-accent">75%</span>
        </div>
        <div className="w-full bg-ai-dark-secondary rounded-full h-2">
          <div className="bg-ai-accent h-2 rounded-full" style={{ width: '75%' }} />
        </div>
        <div className="flex justify-between items-center mt-3">
          <span className="text-ai-text">Generative Models (GANs, Diffusion)</span>
          <span className="text-ai-accent">80%</span>
        </div>
        <div className="w-full bg-ai-dark-secondary rounded-full h-2">
          <div className="bg-ai-accent h-2 rounded-full" style={{ width: '80%' }} />
        </div>
        <div className="flex justify-between items-center mt-3">
          <span className="text-ai-text">Computer Vision</span>
          <span className="text-ai-accent">90%</span>
        </div>
        <div className="w-full bg-ai-dark-secondary rounded-full h-2">
          <div className="bg-ai-accent h-2 rounded-full" style={{ width: '90%' }} />
        </div>
      </div>
    </div>
  ),
  leadership: (
    <div className="space-y-3">
      <p className="text-ai-accent font-mono">LEADERSHIP EXPERIENCE</p>
      <div className="border border-ai-accent/30 rounded-lg p-4 bg-ai-accent/5">
        <p className="text-xl font-bold text-ai-text">Chief Developer Officer</p>
        <p className="text-ai-accent">Skillkug</p>
      </div>
      <ul className="space-y-2 text-sm text-ai-text-muted">
        <li className="flex items-start">
          <ChevronRight className="w-4 h-4 text-ai-accent mt-1 mr-2" />
          Leading development architecture and technical strategy for AI-powered products
        </li>
        <li className="flex items-start">
          <ChevronRight className="w-4 h-4 text-ai-accent mt-1 mr-2" />
          Designing and implementing intelligent systems and ML pipelines
        </li>
        <li className="flex items-start">
          <ChevronRight className="w-4 h-4 text-ai-accent mt-1 mr-2" />
          Guiding engineering direction and best practices for scalable platforms
        </li>
        <li className="flex items-start">
          <ChevronRight className="w-4 h-4 text-ai-accent mt-1 mr-2" />
          Building and leading high-performing development teams focused on AI innovation
        </li>
      </ul>
    </div>
  ),
  github: (
    <div className="space-y-2">
      <p className="text-ai-accent font-mono">GITHUB PROFILE</p>
      <p className="text-ai-text">github.com/VATSALVARSHNEY108</p>
      <div className="grid grid-cols-2 gap-4 mt-3">
        <div className="text-center p-3 bg-ai-dark rounded-lg">
          <p className="text-2xl font-bold text-ai-accent">30+</p>
          <p className="text-xs text-ai-text-muted">Repositories</p>
        </div>
        <div className="text-center p-3 bg-ai-dark rounded-lg">
          <p className="text-2xl font-bold text-green-400">1200+</p>
          <p className="text-xs text-ai-text-muted">Contributions</p>
        </div>
      </div>
    </div>
  ),
  contact: (
    <div className="space-y-3">
      <p className="text-ai-accent font-mono">CONTACT INFORMATION</p>
      <div className="space-y-2">
        <p className="text-ai-text">
          <span className="text-ai-text-muted">Email: </span>
          vatsal.varshney108@gmail.com
        </p>
        <p className="text-ai-text">
          <span className="text-ai-text-muted">GitHub: </span>
          github.com/VATSALVARSHNEY108
        </p>
        <p className="text-ai-text">
          <span className="text-ai-text-muted">LinkedIn: </span>
          linkedin.com/in/vatsal-varshney
        </p>
      </div>
    </div>
  ),
  clear: 'CLEAR',
};

export default function AITerminal() {
  const [input, setInput] = useState('');
  const [commands, setCommands] = useState<Command[]>([
    { 
      input: 'help', 
      output: COMMANDS.help 
    }
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalRef.current?.scrollTo(0, terminalRef.current.scrollHeight);
  }, [commands]);

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.toLowerCase().trim();
    
    if (trimmedCmd === 'clear') {
      setCommands([]);
      return;
    }

    if (COMMANDS[trimmedCmd]) {
      setCommands(prev => [...prev, { input: cmd, output: COMMANDS[trimmedCmd] }]);
    } else {
      setCommands(prev => [
        ...prev, 
        { 
          input: cmd, 
          output: <p className="text-red-400">Command not found: {cmd}. Type &apos;help&apos; for available commands.</p> 
        }
      ]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && input.trim()) {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div className="bg-ai-dark-secondary border border-ai-border rounded-xl overflow-hidden">
      {/* Terminal Header */}
      <div className="bg-ai-dark border-b border-ai-border px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-ai-text-muted" />
          <span className="text-sm font-mono text-ai-text-muted">AI Terminal</span>
        </div>
        <div className="flex items-center space-x-1">
          <Zap className="w-3 h-3 text-ai-accent" />
          <span className="text-xs text-ai-accent font-mono">vatsal@portfolio</span>
        </div>
      </div>

      {/* Terminal Content */}
      <div 
        ref={terminalRef}
        className="p-4 h-64 overflow-y-auto font-mono text-sm"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="text-ai-accent mb-4">
          <p>Welcome to Vatsal&apos;s AI Terminal!</p>
          <p className="text-ai-text-muted">Type &apos;help&apos; to see available commands.</p>
        </div>

        {commands.map((cmd, idx) => (
          <div key={idx} className="mb-4">
            <div className="flex items-center space-x-2 text-ai-accent">
              <span className="text-ai-text-muted">➜</span>
              <span>{cmd.input}</span>
            </div>
            <div className="mt-1 ml-4 text-ai-text-muted">
              {cmd.output}
            </div>
          </div>
        ))}

        <div className="flex items-center space-x-2">
          <span className="text-ai-accent">➜</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a command..."
            className="bg-transparent text-ai-text focus:outline-none flex-1"
            autoFocus
          />
        </div>
      </div>
    </div>
  );
}

