'use client';

import React, { useEffect, useRef } from 'react';
import AnimationErrorBoundary from './AnimationErrorBoundary';

interface TechIcon {
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

const AnimatedTechBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const techIconsRef = useRef<TechIcon[]>([]);
  const animationFrameRef = useRef<number>();

  const technologies = [
    'React', 'Node.js', 'TypeScript', 'Python', 'AWS', 'Docker',
    'Kubernetes', 'MongoDB', 'PostgreSQL', 'GraphQL', 'Next.js',
    'Vue.js', 'Angular', 'Java', '.NET', 'Azure', 'GCP',
    'Redis', 'Elasticsearch', 'Kafka', 'Terraform', 'Jenkins',
    'Git', 'CI/CD', 'Microservices', 'API', 'Cloud', 'DevOps',
    'AI/ML', 'Blockchain', 'IoT', 'Security', 'Analytics'
  ];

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

      // Initialize tech icons
      const initTechIcons = () => {
        try {
          techIconsRef.current = technologies.map(() => ({
            name: technologies[Math.floor(Math.random() * technologies.length)],
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            size: 12 + Math.random() * 8,
            opacity: 0.15 + Math.random() * 0.25,
          }));
        } catch (error) {
          console.error('Error initializing tech icons:', error);
        }
      };

      initTechIcons();

      const animate = () => {
        try {
          if (!ctx || !canvas) return;

          ctx.clearRect(0, 0, canvas.width, canvas.height);

          // Update and draw tech icons
          techIconsRef.current.forEach((icon) => {
            try {
              // Update position
              icon.x += icon.vx;
              icon.y += icon.vy;

              // Bounce off edges
              if (icon.x < 0 || icon.x > canvas.width) icon.vx *= -1;
              if (icon.y < 0 || icon.y > canvas.height) icon.vy *= -1;

              // Keep within bounds
              icon.x = Math.max(0, Math.min(canvas.width, icon.x));
              icon.y = Math.max(0, Math.min(canvas.height, icon.y));

              // Draw text
              ctx.save();
              ctx.globalAlpha = icon.opacity;
              ctx.font = `${icon.size}px Inter, system-ui, sans-serif`;
              ctx.fillStyle = '#22c55e';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(icon.name, icon.x, icon.y);
              ctx.restore();
            } catch (error) {
              console.error('Error drawing tech icon:', error);
            }
          });

          // Draw connections between nearby icons
          ctx.save();
          ctx.strokeStyle = '#22c55e';
          ctx.lineWidth = 0.5;

          for (let i = 0; i < techIconsRef.current.length; i++) {
            for (let j = i + 1; j < techIconsRef.current.length; j++) {
              try {
                const icon1 = techIconsRef.current[i];
                const icon2 = techIconsRef.current[j];
                const dx = icon1.x - icon2.x;
                const dy = icon1.y - icon2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                  ctx.globalAlpha = (1 - distance / 150) * 0.1;
                  ctx.beginPath();
                  ctx.moveTo(icon1.x, icon1.y);
                  ctx.lineTo(icon2.x, icon2.y);
                  ctx.stroke();
                }
              } catch (error) {
                console.error('Error drawing connection:', error);
              }
            }
          }
          ctx.restore();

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
      console.error('Error in AnimatedTechBackground:', error);
    }
  }, []);

  return (
    <AnimationErrorBoundary>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.4 }}
      />
    </AnimationErrorBoundary>
  );
};

export default AnimatedTechBackground;
