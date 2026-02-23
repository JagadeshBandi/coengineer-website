'use client';

import React, { useEffect, useRef } from 'react';
import AnimationErrorBoundary from './AnimationErrorBoundary';

interface PerformanceMonitorProps {
  children: React.ReactNode;
}

const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({ children }) => {
  const performanceRef = useRef<{
    startTime: number;
    frameCount: number;
    lastFrameTime: number;
    memoryUsage: number[];
  }>({
    startTime: Date.now(),
    frameCount: 0,
    lastFrameTime: Date.now(),
    memoryUsage: [],
  });

  useEffect(() => {
    const monitor = () => {
      try {
        const now = Date.now();
        const perf = performanceRef.current;
        
        // Track frame rate
        perf.frameCount++;
        const frameDelta = now - perf.lastFrameTime;
        perf.lastFrameTime = now;

        // Track memory usage if available
        if ('memory' in performance) {
          const memory = (performance as any).memory;
          const usedMB = Math.round(memory.usedJSHeapSize / 1048576);
          perf.memoryUsage.push(usedMB);
          
          // Keep only last 100 samples
          if (perf.memoryUsage.length > 100) {
            perf.memoryUsage.shift();
          }

          // Log memory warnings
          if (usedMB > 100) {
            console.warn(`High memory usage detected: ${usedMB}MB`);
          }
        }

        // Log performance warnings every 10 seconds
        if (perf.frameCount % 600 === 0) {
          const avgFrameTime = frameDelta;
          if (avgFrameTime > 16) {
            console.warn(`Performance issue detected: Frame time ${avgFrameTime}ms`);
          }
        }

      } catch (error) {
        console.error('Performance monitoring error:', error);
      }
    };

    const interval = setInterval(monitor, 16); // ~60fps monitoring
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimationErrorBoundary>
      {children}
    </AnimationErrorBoundary>
  );
};

export default PerformanceMonitor;
