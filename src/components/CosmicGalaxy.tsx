import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  color: string;
  glowColor: string;
  twinkleSpeed: number;
  twinklePhase: number;
  parallaxDepth: number;
}

export const CosmicGalaxy: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollRef = useRef({ current: 0, target: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number | null = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let lastWidth = -1;
    let lastParticleCount = -1;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    const colorPalettes = [
      { color: 'rgba(255, 255, 255,', glow: 'rgba(255, 255, 255,' }, // Pure white stars
      { color: 'rgba(100, 210, 255,', glow: 'rgba(14, 165, 233,' },  // Club Accent Cyan
      { color: 'rgba(249, 115, 22,', glow: 'rgba(234, 88, 12,' },    // Orange 500
      { color: 'rgba(215, 240, 255,', glow: 'rgba(100, 210, 255,' }, // Light cyan dust
    ];

    let particles: Particle[] = [];

    const generateField = (count: number) => {
      particles = [];
      for (let i = 0; i < count; i++) {
        const pal = colorPalettes[Math.floor(Math.random() * colorPalettes.length)];
        const isCore = Math.random() < 0.1;
        const size = isCore ? 1.0 + Math.random() * 1.5 : 0.5 + Math.random() * 1.0;

        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.15, // Very slow drift
          vy: (Math.random() - 0.5) * 0.15,
          size,
          baseAlpha: 0.15 + Math.random() * 0.5,
          color: pal.color,
          glowColor: pal.glow,
          twinkleSpeed: 0.01 + Math.random() * 0.03,
          twinklePhase: Math.random() * Math.PI * 2,
          parallaxDepth: 0.1 + Math.random() * 0.6, // Slower parallax for background depth
        });
      }
    };

    let time = 0;

    const drawFrame = (animate: boolean) => {
      if (animate) {
        time += 0.016;
        // Smooth scroll interpolation
        scrollRef.current.current +=
          (scrollRef.current.target - scrollRef.current.current) * 0.08;
      }
      const scrollY = animate ? scrollRef.current.current : 0;

      // Clear Canvas
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#061619'; // Data Polaris club-dark
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
          p.x += p.vx + Math.sin(time + i) * 0.02;
          p.y += p.vy + Math.cos(time + i) * 0.02;
        }

        // Apply parallax offset based on scroll
        // Subtract scrollY so particles move UP when scrolling DOWN
        let drawY = p.y - scrollY * p.parallaxDepth;
        let drawX = p.x;

        // Infinite wrapping
        drawY = ((drawY % height) + height) % height;
        drawX = ((drawX % width) + width) % width;

        // Twinkling
        const twinkle = animate
          ? Math.sin(time * 3 * p.twinkleSpeed + p.twinklePhase) * 0.3 + 0.7
          : 0.85;
        const currentAlpha = Math.min(Math.max(p.baseAlpha * twinkle, 0.05), 0.8);

        // Draw particle
        ctx.beginPath();
        ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${currentAlpha})`;
        ctx.fill();

        // Draw glow for larger stars
        if (p.size > 1.2) {
          ctx.beginPath();
          ctx.arc(drawX, drawY, p.size * 3, 0, Math.PI * 2);
          ctx.fillStyle = `${p.glowColor} ${currentAlpha * 0.15})`;
          ctx.fill();
        }
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const tick = () => {
      if (prefersReducedMotion || document.hidden) {
        animationFrameId = null;
        return;
      }
      drawFrame(true);
      animationFrameId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      stopLoop();
      if (prefersReducedMotion) {
        drawFrame(false);
        return;
      }
      if (document.hidden) return;
      animationFrameId = requestAnimationFrame(tick);
    };

    const handleResize = () => {
      if (!canvas) return;
      const newWidth = window.innerWidth;
      const newHeight = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = newWidth;
      height = newHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = newWidth < 768 ? 300 : 800;
      if (newWidth !== lastWidth || targetCount !== lastParticleCount) {
        lastWidth = newWidth;
        lastParticleCount = targetCount;
        generateField(targetCount);
      }

      if (prefersReducedMotion) {
        drawFrame(false);
      }
    };

    const handleScroll = () => {
      scrollRef.current.target = window.scrollY;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      startLoop();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    handleResize();
    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, []);

  // Render into document.body via a portal so that `position: fixed` on the
  // wrapper is always relative to the true viewport — immune to any
  // `transform`, `filter`, `will-change`, or `perspective` set on ancestor
  // elements inside the React tree (e.g. Framer Motion wrappers).
  return createPortal(
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1, // Changed from 0 to -1 so it stays behind app content
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
          pointerEvents: 'none',
          background: '#061619', // Data Polaris club-dark
        }}
      />
    </div>,
    document.body
  );
};
