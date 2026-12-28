import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const CYAN_PALETTE = ['#087F8C', '#09CADB', '#18C5D4', '#32E5F2'];

function buildLogoParticles(logicalSize) {
  const offscreen = document.createElement('canvas');
  offscreen.width = logicalSize;
  offscreen.height = logicalSize;
  const ctx = offscreen.getContext('2d');
  if (!ctx) return [];

  const scale = logicalSize / 32;
  ctx.clearRect(0, 0, logicalSize, logicalSize);

  // Outer Webzo ring (matches LogoMark: cx=16, cy=16, r=12, strokeWidth=2.8)
  ctx.beginPath();
  ctx.arc(16 * scale, 16 * scale, 12 * scale, 0, Math.PI * 2);
  ctx.strokeStyle = '#09CADB';
  ctx.lineWidth = 2.8 * scale;
  ctx.stroke();

  // Inner Webzo dot (matches LogoMark: cx=11.5, cy=11.5, r=3.2)
  ctx.beginPath();
  ctx.arc(11.5 * scale, 11.5 * scale, 3.2 * scale, 0, Math.PI * 2);
  ctx.fillStyle = '#09CADB';
  ctx.fill();

  const { data } = ctx.getImageData(0, 0, logicalSize, logicalSize);
  const particles = [];
  const step = logicalSize >= 340 ? 4 : 3;

  for (let y = 0; y < logicalSize; y += step) {
    for (let x = 0; x < logicalSize; x += step) {
      const alpha = data[(y * logicalSize + x) * 4 + 3];
      if (alpha > 80) {
        const jitterX = (Math.random() - 0.5) * 2.2;
        const jitterY = (Math.random() - 0.5) * 2.2;
        const ox = x + jitterX;
        const oy = y + jitterY;
        particles.push({
          ox,
          oy,
          x: ox + (Math.random() - 0.5) * 40,
          y: oy + (Math.random() - 0.5) * 40,
          vx: 0,
          vy: 0,
          radius: 1.15 + Math.random() * 1.25,
          color: CYAN_PALETTE[Math.floor(Math.random() * CYAN_PALETTE.length)],
        });
      }
    }
  }

  return particles;
}

export function InteractiveLogoParticles({ className = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let logicalSize = Math.min(Math.max(container.clientWidth || 340, 260), 400);
    let particles = [];

    const setupCanvas = () => {
      logicalSize = Math.min(Math.max(container.clientWidth || 340, 260), 400);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = logicalSize * dpr;
      canvas.height = logicalSize * dpr;
      canvas.style.width = `${logicalSize}px`;
      canvas.style.height = `${logicalSize}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = buildLogoParticles(logicalSize);
    };

    setupCanvas();

    const drawStatic = () => {
      ctx.clearRect(0, 0, logicalSize, logicalSize);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.ox, p.oy, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawStatic();
      const handleResize = () => {
        setupCanvas();
        drawStatic();
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }

    const repelRadius = 74;
    const repelStrength = 9.5;
    const spring = 0.065;
    const friction = 0.84;

    const tick = () => {
      ctx.clearRect(0, 0, logicalSize, logicalSize);
      const pointer = pointerRef.current;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist > 0.01 && dist < repelRadius) {
            const force = ((repelRadius - dist) / repelRadius) * repelStrength;
            const angle = Math.atan2(dy, dx);
            p.vx += Math.cos(angle) * force + (Math.random() - 0.5) * 0.6;
            p.vy += Math.sin(angle) * force + (Math.random() - 0.5) * 0.6;
          }
        }

        // Spring back to logo origin
        p.vx += (p.ox - p.x) * spring;
        p.vy += (p.oy - p.y) * spring;

        p.vx *= friction;
        p.vy *= friction;

        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(tick);
    };

    animationId = window.requestAnimationFrame(tick);

    const handleResize = () => {
      setupCanvas();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion]);

  const updatePointer = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    pointerRef.current = {
      x: clientX - rect.left,
      y: clientY - rect.top,
      active: true,
    };
  };

  const clearPointer = () => {
    pointerRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto flex w-full max-w-[380px] flex-col items-center justify-center ${className}`}
    >
      {/* Subtle ambient glow behind the Webzo particle logo */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full bg-brand-primary/15 blur-3xl"
        aria-hidden="true"
      />

      <canvas
        ref={canvasRef}
        onPointerMove={(e) => updatePointer(e.clientX, e.clientY)}
        onPointerLeave={clearPointer}
        onTouchMove={(e) => {
          if (e.touches[0]) {
            updatePointer(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchEnd={clearPointer}
        role="img"
        aria-label="Interactive Webzo particle logo"
        className="relative z-10 cursor-crosshair touch-none select-none"
      />
    </div>
  );
}
