'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, TrendingDown, Zap, Cpu } from 'lucide-react';

interface TrainingEpoch {
  epoch: number;
  loss: number;
  accuracy: number;
}

export default function ModelTrainingSimulation() {
  const [isTraining, setIsTraining] = useState(false);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [epochs, setEpochs] = useState<TrainingEpoch[]>([]);
  const [maxEpochs] = useState(50);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  const generateLoss = (epoch: number): number => {
    // Simulate decreasing loss with some noise
    const baseLoss = 2.5 * Math.exp(-epoch * 0.1);
    const noise = (Math.random() - 0.5) * 0.1;
    return Math.max(0.1, baseLoss + noise);
  };

  const generateAccuracy = (epoch: number): number => {
    // Simulate increasing accuracy with some noise
    const baseAcc = 0.1 + (0.85 * (1 - Math.exp(-epoch * 0.12)));
    const noise = (Math.random() - 0.5) * 0.02;
    return Math.min(0.98, Math.max(0.1, baseAcc + noise));
  };

  useEffect(() => {
    if (!isTraining || currentEpoch >= maxEpochs) return;

    const interval = setInterval(() => {
      setCurrentEpoch(prev => {
        const newEpoch = prev + 1;
        const loss = generateLoss(newEpoch);
        const accuracy = generateAccuracy(newEpoch);
        
        setEpochs(prev => [...prev, { epoch: newEpoch, loss, accuracy }]);
        
        if (newEpoch >= maxEpochs) {
          setIsTraining(false);
        }
        
        return newEpoch;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isTraining, currentEpoch, maxEpochs]);

  // Draw chart
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const width = rect.width;
    const height = rect.height;
    const padding = 40;

    ctx.clearRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 1;

    // Vertical lines
    for (let i = 0; i <= 5; i++) {
      const x = padding + (width - padding * 2) * (i / 5);
      ctx.beginPath();
      ctx.moveTo(x, padding);
      ctx.lineTo(x, height - padding);
      ctx.stroke();
    }

    // Horizontal lines
    for (let i = 0; i <= 5; i++) {
      const y = padding + (height - padding * 2) * (i / 5);
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    if (epochs.length < 2) return;

    // Draw loss line
    ctx.beginPath();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;

    epochs.forEach((ep, idx) => {
      const x = padding + (width - padding * 2) * (ep.epoch / maxEpochs);
      const y = height - padding - (height - padding * 2) * (ep.loss / 2.5);
      
      if (idx === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Draw accuracy line
    ctx.beginPath();
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2;

    epochs.forEach((ep, idx) => {
      const x = padding + (width - padding * 2) * (ep.epoch / maxEpochs);
      const y = height - padding - (height - padding * 2) * ep.accuracy;
      
      if (idx === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Draw legend
    ctx.font = '12px JetBrains Mono';
    ctx.fillStyle = '#ef4444';
    ctx.fillText('Loss', width - 60, 20);
    ctx.fillStyle = '#22c55e';
    ctx.fillText('Accuracy', width - 60, 40);

  }, [epochs, maxEpochs]);

  const reset = () => {
    setIsTraining(false);
    setCurrentEpoch(0);
    setEpochs([]);
  };

  const currentMetrics = epochs.length > 0 ? epochs[epochs.length - 1] : { loss: 2.5, accuracy: 0.1 };

  return (
    <div className="bg-ai-dark-secondary border border-ai-border rounded-xl overflow-hidden">
      {/* Header */}
      <div className="bg-ai-dark border-b border-ai-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Cpu className="w-5 h-5 text-ai-accent" />
          <span className="text-sm font-mono text-ai-text">Model Training Simulation</span>
        </div>
        <div className="flex items-center space-x-2">
          {isTraining ? (
            <div className="flex items-center space-x-1">
              <Zap className="w-4 h-4 text-ai-accent animate-pulse" />
              <span className="text-xs text-ai-accent">Training...</span>
            </div>
          ) : (
            <span className="text-xs text-ai-text-muted">Ready</span>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="p-4">
        <canvas
          ref={canvasRef}
          className="w-full h-48"
        />

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="bg-ai-dark rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-ai-text-muted">Loss</span>
              <TrendingDown className="w-4 h-4 text-red-400" />
            </div>
            <p className="text-2xl font-bold text-red-400">{currentMetrics.loss.toFixed(4)}</p>
          </div>
          <div className="bg-ai-dark rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-ai-text-muted">Accuracy</span>
              <TrendingDown className="w-4 h-4 text-green-400" />
            </div>
            <p className="text-2xl font-bold text-green-400">{(currentMetrics.accuracy * 100).toFixed(2)}%</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-4 mt-4">
          <button
            onClick={() => setIsTraining(!isTraining)}
            disabled={currentEpoch >= maxEpochs}
            className="flex items-center space-x-2 px-4 py-2 bg-ai-accent text-ai-dark rounded-lg hover:bg-ai-accent/90 disabled:opacity-50 transition-colors"
          >
            {isTraining ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span className="text-sm font-semibold">{isTraining ? 'Pause' : 'Train'}</span>
          </button>
          <button
            onClick={reset}
            className="flex items-center space-x-2 px-4 py-2 bg-ai-dark border border-ai-border text-ai-text rounded-lg hover:border-ai-accent/50 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="text-sm">Reset</span>
          </button>
        </div>

        {/* Progress */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-ai-text-muted mb-1">
            <span>Epoch Progress</span>
            <span>{currentEpoch} / {maxEpochs}</span>
          </div>
          <div className="w-full bg-ai-dark rounded-full h-2">
            <motion.div 
              className="bg-gradient-to-r from-ai-accent to-ai-accent-secondary h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(currentEpoch / maxEpochs) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

