'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

const SecureHandsAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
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

    // Initialize security particles
    const initParticles = () => {
      particlesRef.current = Array.from({ length: 50 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: 2 + Math.random() * 3,
        opacity: 0.1 + Math.random() * 0.3,
      }));
    };

    initParticles();

    const drawHands = (time: number) => {
      if (!ctx || !canvas) return;

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const handSize = Math.min(canvas.width, canvas.height) * 0.15;

      ctx.save();

      // Left hand (stylized)
      const leftHandX = centerX - handSize * 1.2;
      const rightHandX = centerX + handSize * 1.2;
      const handY = centerY;

      // Draw connecting energy field between hands
      const gradient = ctx.createLinearGradient(leftHandX, handY, rightHandX, handY);
      gradient.addColorStop(0, 'rgba(34, 197, 94, 0)');
      gradient.addColorStop(0.5, `rgba(34, 197, 94, ${0.1 + Math.sin(time * 0.002) * 0.05})`);
      gradient.addColorStop(1, 'rgba(34, 197, 94, 0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.ellipse(centerX, handY, handSize * 1.2, handSize * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Draw left hand shape
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.3)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      // Palm
      ctx.arc(leftHandX, handY, handSize * 0.5, 0, Math.PI * 2);
      ctx.stroke();

      // Fingers (simplified as curved lines)
      for (let i = -2; i <= 2; i++) {
        const angle = (i * Math.PI) / 6;
        const fingerX = leftHandX + Math.cos(angle) * handSize * 0.3;
        const fingerY = handY + Math.sin(angle) * handSize * 0.3;
        
        ctx.beginPath();
        ctx.moveTo(fingerX, fingerY);
        ctx.quadraticCurveTo(
          fingerX + Math.cos(angle) * handSize * 0.4,
          fingerY + Math.sin(angle) * handSize * 0.4 - handSize * 0.2,
          fingerX + Math.cos(angle) * handSize * 0.6,
          fingerY + Math.sin(angle) * handSize * 0.5 - handSize * 0.3
        );
        ctx.stroke();
      }

      // Draw right hand shape
      ctx.beginPath();
      ctx.arc(rightHandX, handY, handSize * 0.5, 0, Math.PI * 2);
      ctx.stroke();

      // Right hand fingers
      for (let i = -2; i <= 2; i++) {
        const angle = Math.PI + (i * Math.PI) / 6;
        const fingerX = rightHandX + Math.cos(angle) * handSize * 0.3;
        const fingerY = handY + Math.sin(angle) * handSize * 0.3;
        
        ctx.beginPath();
        ctx.moveTo(fingerX, fingerY);
        ctx.quadraticCurveTo(
          fingerX + Math.cos(angle) * handSize * 0.4,
          fingerY + Math.sin(angle) * handSize * 0.4 - handSize * 0.2,
          fingerX + Math.cos(angle) * handSize * 0.6,
          fingerY + Math.sin(angle) * handSize * 0.5 - handSize * 0.3
        );
        ctx.stroke();
      }

      // Draw shield in center
      const shieldPulse = 1 + Math.sin(time * 0.003) * 0.1;
      ctx.fillStyle = `rgba(34, 197, 94, ${0.2 + Math.sin(time * 0.003) * 0.1})`;
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.5)';
      ctx.lineWidth = 2;

      ctx.beginPath();
      const shieldSize = handSize * 0.4 * shieldPulse;
      ctx.moveTo(centerX, centerY - shieldSize);
      ctx.quadraticCurveTo(centerX + shieldSize, centerY - shieldSize * 0.5, centerX + shieldSize, centerY);
      ctx.quadraticCurveTo(centerX + shieldSize, centerY + shieldSize * 0.8, centerX, centerY + shieldSize);
      ctx.quadraticCurveTo(centerX - shieldSize, centerY + shieldSize * 0.8, centerX - shieldSize, centerY);
      ctx.quadraticCurveTo(centerX - shieldSize, centerY - shieldSize * 0.5, centerX, centerY - shieldSize);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Draw checkmark in shield
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.8)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(centerX - shieldSize * 0.3, centerY);
      ctx.lineTo(centerX - shieldSize * 0.1, centerY + shieldSize * 0.3);
      ctx.lineTo(centerX + shieldSize * 0.4, centerY - shieldSize * 0.2);
      ctx.stroke();

      ctx.restore();
    };

    const animate = () => {
      if (!ctx || !canvas) return;

      timeRef.current += 16;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw security particles
      particlesRef.current.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        particle.x = Math.max(0, Math.min(canvas.width, particle.x));
        particle.y = Math.max(0, Math.min(canvas.height, particle.y));

        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Draw hands and shield
      drawHands(timeRef.current);

      // Draw connecting lines between particles (security network)
      ctx.save();
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 0.5;

      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const p1 = particlesRef.current[i];
          const p2 = particlesRef.current[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.globalAlpha = (1 - distance / 100) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      ctx.restore();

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
      style={{ opacity: 0.6 }}
    />
  );
};

export default SecureHandsAnimation;
