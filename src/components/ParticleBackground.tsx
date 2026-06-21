import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  initialAlpha: number;
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const maxParticles = 65;

    // Handle high-DPI displays
    const resizeCanvas = () => {
      const container = containerRef.current;
      if (!container || !canvas) return;

      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);

      // Re-initialize or adjust particles within boundaries
      initParticles(width, height);
    };

    const initParticles = (width: number, height: number) => {
      particles = [];
      const colors = [
        "rgba(59, 130, 246,",  // Blue 500
        "rgba(147, 51, 234,",  // Purple 600
        "rgba(99, 102, 241,",  // Indigo 500
        "rgba(100, 116, 139,", // Slate 500
      ];

      for (let i = 0; i < maxParticles; i++) {
        const size = Math.random() * 1.5 + 0.8;
        const initialAlpha = Math.random() * 0.35 + 0.15;
        const colorBase = colors[Math.floor(Math.random() * colors.length)];
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          size: size,
          color: colorBase,
          alpha: initialAlpha,
          initialAlpha: initialAlpha,
        });
      }
    };

    // ResizeObserver prevents window.innerWidth mismatch and is highly performant
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Initial setup
    resizeCanvas();

    const draw = () => {
      const parent = containerRef.current;
      if (!parent) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;

      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around boundaries
        if (p.x < 0) {
          p.x = width;
        } else if (p.x > width) {
          p.x = 0;
        }

        if (p.y < 0) {
          p.y = height;
        } else if (p.y > height) {
          p.y = 0;
        }

        // Mouse influence: drift slightly towards mouse if active and close
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const influenceRadius = 150;

          if (dist < influenceRadius) {
            const force = (influenceRadius - dist) / influenceRadius;
            // Subtle attraction force to mouse cursor
            p.x += (dx / dist) * force * 0.35;
            p.y += (dy / dist) * force * 0.35;
            p.alpha = Math.min(p.initialAlpha + force * 0.3, 0.7);
          } else {
            // Decay back to baseline opacity slowly
            if (p.alpha > p.initialAlpha) {
              p.alpha -= 0.005;
            }
          }
        } else {
          // Normal opacity recovery
          if (p.alpha > p.initialAlpha) {
            p.alpha -= 0.005;
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha.toFixed(3)})`;
        ctx.fill();

        // Draw connections between nearby particles (within 90px range)
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const renderLineDist = 85;

          if (dist < renderLineDist) {
            const lineAlpha = (1 - dist / renderLineDist) * 0.09 * Math.min(p.alpha, p2.alpha);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(147, 51, 234, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="absolute inset-0 w-full h-full pointer-events-auto z-0"
      id="particles-canvas-wrapper"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full pointer-events-none opacity-85"
        id="hero-particles-canvas"
      />
    </div>
  );
}
