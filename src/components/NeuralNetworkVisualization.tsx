'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Node {
  id: number;
  x: number;
  y: number;
  layer: number;
  activated: boolean;
  value: number;
}

interface Connection {
  from: number;
  to: number;
  weight: number;
  active: boolean;
}

export default function NeuralNetworkVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Create neural network layers
    const layerSizes = [4, 6, 6, 4, 2];
    const layerGap = rect.width / (layerSizes.length + 1);
    const newNodes: Node[] = [];
    let nodeId = 0;

    layerSizes.forEach((size, layerIdx) => {
      const yStart = (rect.height - size * 40) / 2;
      for (let i = 0; i < size; i++) {
        newNodes.push({
          id: nodeId++,
          x: layerGap * (layerIdx + 1),
          y: yStart + i * 40 + 20,
          layer: layerIdx,
          activated: false,
          value: 0
        });
      }
    });

    // Create connections
    const newConnections: Connection[] = [];
    newNodes.forEach(node => {
      const nextLayerNodes = newNodes.filter(n => n.layer === node.layer + 1);
      nextLayerNodes.forEach(nextNode => {
        newConnections.push({
          from: node.id,
          to: nextNode.id,
          weight: Math.random() * 2 - 1,
          active: false
        });
      });
    });

    setNodes(newNodes);
    setConnections(newConnections);

    // Animation
    let time = 0;
    const animate = () => {
      time += 0.02;
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Draw connections
      newConnections.forEach(conn => {
        const fromNode = newNodes.find(n => n.id === conn.from)!;
        const toNode = newNodes.find(n => n.id === conn.to)!;
        
        const gradient = ctx.createLinearGradient(fromNode.x, fromNode.y, toNode.x, toNode.y);
        const alpha = conn.active ? 0.8 : 0.1 + Math.sin(time + conn.weight * 5) * 0.05;
        
        if (conn.weight > 0) {
          gradient.addColorStop(0, `rgba(0, 212, 255, ${alpha})`);
          gradient.addColorStop(1, `rgba(124, 58, 237, ${alpha})`);
        } else {
          gradient.addColorStop(0, `rgba(124, 58, 237, ${alpha})`);
          gradient.addColorStop(1, `rgba(0, 212, 255, ${alpha})`);
        }

        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = conn.active ? 2 : 1;
        ctx.stroke();
      });

      // Draw nodes
      newNodes.forEach(node => {
        const pulse = Math.sin(time * 2 + node.layer) * 0.2 + 0.8;
        const radius = node.activated ? 12 : 8;
        
        // Glow effect
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius * 2);
        gradient.addColorStop(0, `rgba(0, 212, 255, ${pulse * 0.5})`);
        gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Node
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = node.activated ? '#00d4ff' : '#27272a';
        ctx.fill();
        ctx.strokeStyle = node.activated ? '#00d4ff' : '#3f3f46';
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // Random activation
      if (Math.random() < 0.05) {
        const randomNode = newNodes[Math.floor(Math.random() * newNodes.length)];
        if (randomNode.layer < layerSizes.length - 1) {
          setNodes(prev => prev.map(n => {
            if (n.id === randomNode.id) {
              return { ...n, activated: true, value: Math.random() };
            }
            if (n.layer > randomNode.layer && Math.random() < 0.3) {
              return { ...n, activated: true, value: Math.random() };
            }
            return { ...n, activated: false };
          }));
          setConnections(prev => prev.map(c => ({
            ...c,
            active: c.from === randomNode.id || (c.to === randomNode.id && Math.random() < 0.5)
          })));
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div 
      className="relative w-full h-64 bg-ai-dark-secondary rounded-xl border border-ai-border overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute top-4 left-4 z-10">
        <h4 className="text-sm font-mono text-ai-text">Neural Network</h4>
        <p className="text-xs text-ai-text-muted">{isHovered ? 'Interactive mode' : 'Hover to interact'}</p>
      </div>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
      />
      <div className="absolute bottom-4 right-4 flex items-center space-x-2">
        <div className="w-3 h-3 bg-ai-accent rounded-full animate-pulse" />
        <span className="text-xs text-ai-text-muted font-mono">Active</span>
      </div>
    </div>
  );
}

