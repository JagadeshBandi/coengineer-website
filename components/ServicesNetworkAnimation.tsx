'use client';

import React, { useEffect, useRef } from 'react';

interface ServiceNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  label: string;
  color: string;
  pulsePhase: number;
}

const ServicesNetworkAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<ServiceNode[]>([]);
  const animationFrameRef = useRef<number>();
  const timeRef = useRef(0);

  const services = [
    { label: 'Development', color: '#3b82f6' },
    { label: 'Cloud', color: '#06b6d4' },
    { label: 'Security', color: '#ef4444' },
    { label: 'Analytics', color: '#f59e0b' },
    { label: 'Consulting', color: '#8b5cf6' },
    { label: 'Integration', color: '#10b981' },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize service nodes in a circular pattern
    const initNodes = () => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = Math.min(canvas.width, canvas.height) * 0.25;

      nodesRef.current = services.map((service, i) => {
        const angle = (i / services.length) * Math.PI * 2 - Math.PI / 2;
        return {
          x: centerX + Math.cos(angle) * radius,
          y: centerY + Math.sin(angle) * radius,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: 35 + Math.random() * 10,
          label: service.label,
          color: service.color,
          pulsePhase: Math.random() * Math.PI * 2,
        };
      });
    };

    initNodes();

    const drawHexagon = (ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string, pulse: number) => {
      const sides = 6;
      const adjustedRadius = radius + Math.sin(pulse) * 3;

      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.6;

      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const angle = (i * Math.PI) / 3;
        const hx = x + Math.cos(angle) * adjustedRadius;
        const hy = y + Math.sin(angle) * adjustedRadius;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.stroke();

      // Fill with gradient
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, adjustedRadius);
      gradient.addColorStop(0, color + '20');
      gradient.addColorStop(1, color + '05');
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.restore();
    };

    const drawConnections = (ctx: CanvasRenderingContext2D) => {
      ctx.save();
      ctx.lineWidth = 1;

      // Draw connections between all nodes
      for (let i = 0; i < nodesRef.current.length; i++) {
        for (let j = i + 1; j < nodesRef.current.length; j++) {
          const node1 = nodesRef.current[i];
          const node2 = nodesRef.current[j];
          
          const dx = node1.x - node2.x;
          const dy = node1.y - node2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Create gradient for connection
          const gradient = ctx.createLinearGradient(node1.x, node1.y, node2.x, node2.y);
          gradient.addColorStop(0, node1.color + '40');
          gradient.addColorStop(0.5, '#22c55e30');
          gradient.addColorStop(1, node2.color + '40');

          ctx.strokeStyle = gradient;
          ctx.globalAlpha = Math.max(0.1, 0.4 - distance / 400);
          
          ctx.beginPath();
          ctx.moveTo(node1.x, node1.y);
          ctx.lineTo(node2.x, node2.y);
          ctx.stroke();

          // Draw data packets moving along connections
          const packetPos = (timeRef.current * 0.001 + (i + j) * 0.3) % 1;
          const packetX = node1.x + (node2.x - node1.x) * packetPos;
          const packetY = node1.y + (node2.y - node1.y) * packetPos;
          
          ctx.fillStyle = '#22c55e';
          ctx.globalAlpha = 0.8;
          ctx.beginPath();
          ctx.arc(packetX, packetY, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    };

    const drawCenterHub = (ctx: CanvasRenderingContext2D, time: number) => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const pulse = Math.sin(time * 0.002) * 0.5 + 0.5;

      ctx.save();

      // Outer glow rings
      for (let i = 3; i >= 1; i--) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, 60 + i * 15 + pulse * 5, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(34, 197, 94, ${0.1 - i * 0.02})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Main hub circle
      const hubGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 50);
      hubGradient.addColorStop(0, 'rgba(34, 197, 94, 0.3)');
      hubGradient.addColorStop(0.5, 'rgba(34, 197, 94, 0.1)');
      hubGradient.addColorStop(1, 'rgba(34, 197, 94, 0)');

      ctx.fillStyle = hubGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 50, 0, Math.PI * 2);
      ctx.fill();

      // Inner solid circle
      ctx.fillStyle = 'rgba(34, 197, 94, 0.2)';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 30 + pulse * 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 30 + pulse * 3, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating elements
      const rotation = time * 0.0005;
      for (let i = 0; i < 4; i++) {
        const angle = rotation + (i * Math.PI) / 2;
        const x = centerX + Math.cos(angle) * 40;
        const y = centerY + Math.sin(angle) * 40;
        
        ctx.fillStyle = '#22c55e';
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const animate = () => {
      if (!ctx || !canvas) return;

      timeRef.current += 16;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update node positions with gentle floating
      nodesRef.current.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        node.pulsePhase += 0.02;

        // Gentle boundaries - keep nodes near their original orbit
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const dx = node.x - centerX;
        const dy = node.y - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const targetRadius = Math.min(canvas.width, canvas.height) * 0.25;

        if (dist > targetRadius + 50 || dist < targetRadius - 50) {
          const angle = Math.atan2(dy, dx);
          node.vx += Math.cos(angle) * -0.01;
          node.vy += Math.sin(angle) * -0.01;
        }

        // Dampen velocity
        node.vx *= 0.99;
        node.vy *= 0.99;

        // Keep within canvas
        if (node.x < 50 || node.x > canvas.width - 50) node.vx *= -1;
        if (node.y < 50 || node.y > canvas.height - 50) node.vy *= -1;
      });

      // Draw connections first (behind nodes)
      drawConnections(ctx);

      // Draw center hub
      drawCenterHub(ctx, timeRef.current);

      // Draw service nodes
      nodesRef.current.forEach((node) => {
        drawHexagon(ctx, node.x, node.y, node.radius, node.color, node.pulsePhase);

        // Draw label
        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.font = '500 12px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.globalAlpha = 0.9;
        ctx.fillText(node.label, node.x, node.y);
        ctx.restore();
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.5 }}
    />
  );
};

export default ServicesNetworkAnimation;
