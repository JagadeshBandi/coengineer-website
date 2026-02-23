'use client';

import React, { useEffect, useRef } from 'react';

interface FloatingElement {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  type: 'idea' | 'code' | 'design' | 'rocket';
  opacity: number;
  rotation: number;
  rotationSpeed: number;
}

const IdeasToRealityAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const elementsRef = useRef<FloatingElement[]>([]);
  const animationFrameRef = useRef<number>();
  const timeRef = useRef(0);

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

    // Initialize floating elements representing ideas becoming reality
    const types: FloatingElement['type'][] = ['idea', 'code', 'design', 'rocket'];
    const initElements = () => {
      elementsRef.current = Array.from({ length: 25 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5 - 0.3,
        size: 15 + Math.random() * 20,
        type: types[Math.floor(Math.random() * types.length)],
        opacity: 0.1 + Math.random() * 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
      }));
    };

    initElements();

    const drawIdeaIcon = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      
      // Draw lightbulb shape
      ctx.beginPath();
      ctx.arc(0, -size * 0.2, size * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(245, 158, 11, 0.5)';
      ctx.fill();
      
      // Base of bulb
      ctx.fillStyle = 'rgba(245, 158, 11, 0.7)';
      ctx.fillRect(-size * 0.15, size * 0.1, size * 0.3, size * 0.25);
      
      ctx.restore();
    };

    const drawCodeIcon = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      
      // Draw code brackets
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.6)';
      ctx.lineWidth = 3;
      
      // Left bracket
      ctx.beginPath();
      ctx.moveTo(-size * 0.3, -size * 0.3);
      ctx.lineTo(-size * 0.5, 0);
      ctx.lineTo(-size * 0.3, size * 0.3);
      ctx.stroke();
      
      // Right bracket
      ctx.beginPath();
      ctx.moveTo(size * 0.3, -size * 0.3);
      ctx.lineTo(size * 0.5, 0);
      ctx.lineTo(size * 0.3, size * 0.3);
      ctx.stroke();
      
      // Slash
      ctx.beginPath();
      ctx.moveTo(-size * 0.1, size * 0.3);
      ctx.lineTo(size * 0.1, -size * 0.3);
      ctx.stroke();
      
      ctx.restore();
    };

    const drawDesignIcon = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      
      // Draw design tools/palette
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.6)';
      ctx.lineWidth = 2;
      
      // Circle palette
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.4, 0, Math.PI * 2);
      ctx.stroke();
      
      // Inner elements
      ctx.fillStyle = 'rgba(139, 92, 246, 0.3)';
      ctx.beginPath();
      ctx.arc(-size * 0.15, -size * 0.15, size * 0.12, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.beginPath();
      ctx.arc(size * 0.15, size * 0.15, size * 0.1, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
    };

    const drawRocketIcon = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      
      // Draw rocket pointing up
      ctx.fillStyle = 'rgba(34, 197, 94, 0.5)';
      
      // Rocket body
      ctx.beginPath();
      ctx.ellipse(0, -size * 0.1, size * 0.25, size * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      
      // Rocket tip
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.5);
      ctx.lineTo(-size * 0.15, -size * 0.25);
      ctx.lineTo(size * 0.15, -size * 0.25);
      ctx.closePath();
      ctx.fill();
      
      // Fins
      ctx.fillStyle = 'rgba(34, 197, 94, 0.7)';
      ctx.beginPath();
      ctx.moveTo(-size * 0.25, size * 0.2);
      ctx.lineTo(-size * 0.4, size * 0.4);
      ctx.lineTo(-size * 0.15, size * 0.3);
      ctx.closePath();
      ctx.fill();
      
      ctx.beginPath();
      ctx.moveTo(size * 0.25, size * 0.2);
      ctx.lineTo(size * 0.4, size * 0.4);
      ctx.lineTo(size * 0.15, size * 0.3);
      ctx.closePath();
      ctx.fill();
      
      ctx.restore();
    };

    const drawCentralTransformation = (time: number) => {
      if (!ctx || !canvas) return;

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const pulse = Math.sin(time * 0.002) * 0.5 + 0.5;

      ctx.save();

      // Outer glow
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 150);
      gradient.addColorStop(0, 'rgba(34, 197, 94, 0.2)');
      gradient.addColorStop(0.5, 'rgba(34, 197, 94, 0.1)');
      gradient.addColorStop(1, 'rgba(34, 197, 94, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 150 + pulse * 20, 0, Math.PI * 2);
      ctx.fill();

      // Inner circle - representing transformation
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 80 + pulse * 10, 0, Math.PI * 2);
      ctx.stroke();

      // Transformation arrows - ideas flowing in, reality flowing out
      const rotation = time * 0.0005;
      for (let i = 0; i < 8; i++) {
        const angle = rotation + (i * Math.PI) / 4;
        const innerR = 90;
        const outerR = 140 + pulse * 15;
        
        const x1 = centerX + Math.cos(angle) * innerR;
        const y1 = centerY + Math.sin(angle) * innerR;
        const x2 = centerX + Math.cos(angle) * outerR;
        const y2 = centerY + Math.sin(angle) * outerR;
        
        ctx.strokeStyle = 'rgba(34, 197, 94, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        
        // Arrowhead
        ctx.fillStyle = 'rgba(34, 197, 94, 0.4)';
        ctx.beginPath();
        ctx.arc(x2, y2, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const animate = () => {
      if (!ctx || !canvas) return;

      timeRef.current += 16;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw floating elements
      elementsRef.current.forEach((element) => {
        element.x += element.vx;
        element.y += element.vy;
        element.rotation += element.rotationSpeed;

        // Reset if out of bounds (ideas always rising upward)
        if (element.y < -50) {
          element.y = canvas.height + 50;
          element.x = Math.random() * canvas.width;
        }
        if (element.x < -50) element.x = canvas.width + 50;
        if (element.x > canvas.width + 50) element.x = -50;

        ctx.save();
        ctx.globalAlpha = element.opacity;

        switch (element.type) {
          case 'idea':
            drawIdeaIcon(ctx, element.x, element.y, element.size, element.rotation);
            break;
          case 'code':
            drawCodeIcon(ctx, element.x, element.y, element.size, element.rotation);
            break;
          case 'design':
            drawDesignIcon(ctx, element.x, element.y, element.size, element.rotation);
            break;
          case 'rocket':
            drawRocketIcon(ctx, element.x, element.y, element.size, element.rotation);
            break;
        }

        ctx.restore();
      });

      // Draw connections between elements (ideas connecting)
      ctx.save();
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 0.5;

      for (let i = 0; i < elementsRef.current.length; i++) {
        for (let j = i + 1; j < elementsRef.current.length; j++) {
          const e1 = elementsRef.current[i];
          const e2 = elementsRef.current[j];
          const dx = e1.x - e2.x;
          const dy = e1.y - e2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.globalAlpha = (1 - distance / 100) * 0.15;
            ctx.beginPath();
            ctx.moveTo(e1.x, e1.y);
            ctx.lineTo(e2.x, e2.y);
            ctx.stroke();
          }
        }
      }
      ctx.restore();

      // Draw central transformation hub
      drawCentralTransformation(timeRef.current);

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

export default IdeasToRealityAnimation;
