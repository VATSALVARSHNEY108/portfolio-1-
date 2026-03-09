'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Database, Cpu, Brain, Zap, ArrowRight, Layers } from 'lucide-react';

interface DataPacket {
  id: number;
  x: number;
  y: number;
  stage: number;
  label: string;
  progress: number;
}

const PIPELINE_STAGES = [
  { name: 'Data Input', icon: Database, color: '#00d4ff' },
  { name: 'Preprocessing', icon: Layers, color: '#22c55e' },
  { name: 'Model Training', icon: Brain, color: '#7c3aed' },
  { name: 'Inference', icon: Cpu, color: '#f59e0b' },
  { name: 'Output', icon: Zap, color: '#ef4444' },
];

export default function DataFlowAnimation() {
  const [packets, setPackets] = useState<DataPacket[]>([]);
  const [isActive, setIsActive] = useState(true);
  const packetIdRef = useRef(0);
  const stagePositions = useRef<{ x: number; y: number }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      // Create new packet
      const newPacket: DataPacket = {
        id: packetIdRef.current++,
        x: 0,
        y: 50,
        stage: 0,
        label: 'Raw Data',
        progress: 0,
      };

      setPackets(prev => [...prev, newPacket]);

      // Animate packet through stages
      let currentStage = 0;
      const stageInterval = setInterval(() => {
        currentStage++;
        
        if (currentStage >= PIPELINE_STAGES.length) {
          clearInterval(stageInterval);
          // Remove packet after completion
          setTimeout(() => {
            setPackets(prev => prev.filter(p => p.id !== newPacket.id));
          }, 500);
        } else {
          // Update packet position
          setPackets(prev => prev.map(p => {
            if (p.id === newPacket.id) {
              const pos = stagePositions.current[currentStage];
              return {
                ...p,
                x: pos.x,
                y: pos.y,
                stage: currentStage,
                label: PIPELINE_STAGES[currentStage].name,
                progress: (currentStage / (PIPELINE_STAGES.length - 1)) * 100,
              };
            }
            return p;
          }));
        }
      }, 800);

    }, 2000);

    return () => {
      clearInterval(interval);
    };
  }, [isActive]);

  // Calculate stage positions
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updatePositions = () => {
      const width = container.offsetWidth;
      const height = container.offsetHeight;
      const padding = 60;
      
      stagePositions.current = PIPELINE_STAGES.map((_, idx) => ({
        x: padding + ((width - padding * 2) / (PIPELINE_STAGES.length - 1)) * idx,
        y: height / 2,
      }));
    };

    updatePositions();
    window.addEventListener('resize', updatePositions);
    return () => window.removeEventListener('resize', updatePositions);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative bg-ai-dark-secondary border border-ai-border rounded-xl overflow-hidden h-64"
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 bg-ai-dark border-b border-ai-border px-4 py-2 flex items-center justify-between z-10">
        <div className="flex items-center space-x-2">
          <Layers className="w-4 h-4 text-ai-accent" />
          <span className="text-sm font-mono text-ai-text">Data Pipeline Flow</span>
        </div>
        <button
          onClick={() => setIsActive(!isActive)}
          className={`text-xs px-2 py-1 rounded ${isActive ? 'bg-green-400/20 text-green-400' : 'bg-ai-border text-ai-text-muted'}`}
        >
          {isActive ? 'Active' : 'Paused'}
        </button>
      </div>

      {/* Pipeline Visualization */}
      <div className="pt-12 h-full relative">
        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {PIPELINE_STAGES.slice(0, -1).map((_, idx) => {
            const start = stagePositions.current[idx];
            const end = stagePositions.current[idx + 1];
            if (!start || !end) return null;

            return (
              <line
                key={idx}
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke="#27272a"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
            );
          })}
        </svg>

        {/* Stage Nodes */}
        {PIPELINE_STAGES.map((stage, idx) => (
          <motion.div
            key={stage.name}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ 
              left: stagePositions.current[idx]?.x || 0, 
              top: stagePositions.current[idx]?.y || 0 
            }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <div 
              className="flex flex-col items-center"
              style={{ color: stage.color }}
            >
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-2"
                style={{ backgroundColor: `${stage.color}20`, border: `1px solid ${stage.color}40` }}
              >
                <stage.icon className="w-6 h-6" style={{ color: stage.color }} />
              </div>
              <span className="text-xs font-mono text-ai-text-muted whitespace-nowrap">{stage.name}</span>
            </div>
          </motion.div>
        ))}

        {/* Data Packets */}
        {packets.map((packet) => (
          <motion.div
            key={packet.id}
            className="absolute flex items-center space-x-2 bg-ai-dark border border-ai-accent rounded-full px-3 py-1 shadow-lg shadow-ai-accent/30"
            style={{
              left: packet.x,
              top: packet.y - 10,
              transform: 'translate(-50%, -50%)',
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
          >
            <div className="w-2 h-2 bg-ai-accent rounded-full animate-pulse" />
            <span className="text-xs text-ai-text font-mono">{packet.label}</span>
          </motion.div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex justify-between text-xs text-ai-text-muted mb-1">
          <span>Pipeline Progress</span>
          <span>{Math.round(packets.reduce((acc, p) => acc + p.progress, 0) / Math.max(packets.length, 1))}%</span>
        </div>
        <div className="w-full bg-ai-dark rounded-full h-1">
          <motion.div 
            className="h-1 rounded-full"
            style={{ 
              background: 'linear-gradient(90deg, #00d4ff, #22c55e, #7c3aed, #f59e0b, #ef4444)'
            }}
            animate={{ width: `${Math.round(packets.reduce((acc, p) => acc + p.progress, 0) / Math.max(packets.length, 1))}%` }}
          />
        </div>
      </div>
    </div>
  );
}

