'use client';

import React, { useEffect, useRef } from 'react';
import AnimationErrorBoundary from './AnimationErrorBoundary';

interface ProgressElement {
  x: number;
  y: number;
  vx: number;
  vy: number;
  progress: number;
  size: number;
  opacity: number;
}

const ProjectStartAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const elementsRef = useRef<ProgressElement[]>([]);
  const animationFrameRef = useRef<number>();
  const timeRef = useRef(0);

  useEffect(() => {
    try {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const resizeCanvas = () => {
        try {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
        } catch (error) {
          console.error('Error resizing canvas:', error);
        }
      };

      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);

      const initElements = () => {
        try {
          elementsRef.current = Array.from({ length: 30 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4 - 0.2,
            progress: Math.random(),
            size: 3 + Math.random() * 4,
            opacity: 0.1 + Math.random() * 0.3,
          }));
        } catch (error) {
          console.error('Error initializing elements:', error);
        }
      };

      initElements();

      const drawProgressBar = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, progress: number, color: string) => {
        try {
          ctx.save();
          
          // Background bar
          ctx.strokeStyle = color + '30';
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + width, y);
          ctx.stroke();

          // Progress fill
          ctx.strokeStyle = color;
          ctx.globalAlpha = 0.7;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + width * progress, y);
          ctx.stroke();

          // Progress indicator dot
          ctx.globalAlpha = 1;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x + width * progress, y, 5, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        } catch (error) {
          console.error('Error drawing progress bar:', error);
        }
      };

      const drawCentralLauncher = (time: number) => {
        try {
          if (!ctx || !canvas) return;

          const centerX = canvas.width / 2;
          const centerY = canvas.height / 2;
          const pulse = Math.sin(time * 0.002) * 0.5 + 0.5;

          ctx.save();

          // Outer rings - project phases
          for (let i = 0; i < 4; i++) {
            const radius = 120 + i * 30 + pulse * 10;
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(34, 197, 94, ${0.08 - i * 0.015})`;
            ctx.lineWidth = 2;
            ctx.setLineDash([8, 16]);
            ctx.stroke();
          }
          ctx.setLineDash([]);

          // Central circle - project hub
          const hubGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 60);
          hubGradient.addColorStop(0, 'rgba(34, 197, 94, 0.3)');
          hubGradient.addColorStop(0.5, 'rgba(34, 197, 94, 0.1)');
          hubGradient.addColorStop(1, 'rgba(34, 197, 94, 0)');

          ctx.fillStyle = hubGradient;
          ctx.beginPath();
          ctx.arc(centerX, centerY, 60 + pulse * 8, 0, Math.PI * 2);
          ctx.fill();

          // Inner core
          ctx.fillStyle = 'rgba(34, 197, 94, 0.2)';
          ctx.beginPath();
          ctx.arc(centerX, centerY, 40 + pulse * 5, 0, Math.PI * 2);
          ctx.fill();

          // Core ring
          ctx.strokeStyle = 'rgba(34, 197, 94, 0.6)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(centerX, centerY, 40 + pulse * 5, 0, Math.PI * 2);
          ctx.stroke();

          // Rotating launch indicators
          const rotation = time * 0.0004;
          for (let i = 0; i < 6; i++) {
            const angle = rotation + (i * Math.PI) / 3;
            const innerR = 45;
            const outerR = 55 + pulse * 3;
            
            const x1 = centerX + Math.cos(angle) * innerR;
            const y1 = centerY + Math.sin(angle) * innerR;
            const x2 = centerX + Math.cos(angle) * outerR;
            const y2 = centerY + Math.sin(angle) * outerR;
            
            ctx.strokeStyle = 'rgba(34, 197, 94, 0.5)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();

            ctx.fillStyle = 'rgba(34, 197, 94, 0.7)';
            ctx.beginPath();
            ctx.arc(x2, y2, 3, 0, Math.PI * 2);
            ctx.fill();
          }

          // Success checkmark
          ctx.strokeStyle = 'rgba(34, 197, 94, 0.8)';
          ctx.lineWidth = 3;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(centerX - 12, centerY + 2);
          ctx.lineTo(centerX - 4, centerY + 10);
          ctx.lineTo(centerX + 12, centerY - 8);
          ctx.stroke();

          ctx.restore();
        } catch (error) {
          console.error('Error drawing central launcher:', error);
        }
      };

      const animate = () => {
        try {
          if (!ctx || !canvas) return;

          timeRef.current += 16;
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          // Update progress elements
          elementsRef.current.forEach((element) => {
            try {
              element.x += element.vx;
              element.y += element.vy;
              element.progress = (element.progress + 0.002) % 1;

              if (element.y < -20) {
                element.y = canvas.height + 20;
                element.x = Math.random() * canvas.width;
              }
              if (element.x < -20) element.x = canvas.width + 20;
              if (element.x > canvas.width + 20) element.x = -20;

              ctx.save();
              ctx.globalAlpha = element.opacity;
              ctx.fillStyle = '#22c55e';
              ctx.beginPath();
              ctx.arc(element.x, element.y, element.size, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            } catch (error) {
              console.error('Error updating element:', error);
            }
          });

          // Draw connections
          ctx.save();
          ctx.strokeStyle = '#22c55e';
          ctx.lineWidth = 0.5;

          for (let i = 0; i < elementsRef.current.length; i++) {
            for (let j = i + 1; j < elementsRef.current.length; j++) {
              try {
                const e1 = elementsRef.current[i];
                const e2 = elementsRef.current[j];
                const dx = e1.x - e2.x;
                const dy = e1.y - e2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 80) {
                  ctx.globalAlpha = (1 - distance / 80) * 0.12;
                  ctx.beginPath();
                  ctx.moveTo(e1.x, e1.y);
                  ctx.lineTo(e2.x, e2.y);
                  ctx.stroke();
                }
              } catch (error) {
                console.error('Error drawing connection:', error);
              }
            }
          }
          ctx.restore();

          // Draw progress bars in corners
          const time = timeRef.current;
          drawProgressBar(ctx, 50, 50, 100, (Math.sin(time * 0.001) + 1) / 2, '#22c55e');
          drawProgressBar(ctx, canvas.width - 150, 50, 100, (Math.sin(time * 0.0015 + 1) + 1) / 2, '#3b82f6');
          drawProgressBar(ctx, 50, canvas.height - 50, 100, (Math.sin(time * 0.0012 + 2) + 1) / 2, '#8b5cf6');
          drawProgressBar(ctx, canvas.width - 150, canvas.height - 50, 100, (Math.sin(time * 0.0018 + 3) + 1) / 2, '#06b6d4');

          // Draw central launcher
          drawCentralLauncher(timeRef.current);

          animationFrameRef.current = requestAnimationFrame(animate);
        } catch (error) {
          console.error('Error in animation frame:', error);
        }
      };

      animate();

      return () => {
        try {
          window.removeEventListener('resize', resizeCanvas);
          if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
          }
        } catch (error) {
          console.error('Error in cleanup:', error);
        }
      };
    } catch (error) {
      console.error('Error in ProjectStartAnimation:', error);
    }
  }, []);

  return (
    <AnimationErrorBoundary>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.5 }}
      />
    </AnimationErrorBoundary>
  );
};

export default ProjectStartAnimation;
