import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number; // depth: 0 (far) to 1 (near)
  r: number;
  speed: number;
  drift: number;
  hue: number;
}

/**
 * 3D particle field: glowing "dough dust" particles drift toward the
 * viewer on a canvas, giving a real sense of depth behind the hero.
 */
export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    const particles: Particle[] = [];
    const COUNT = 90;

    const resize = () => {
      width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };
    resize();
    window.addEventListener('resize', resize);

    const spawn = (initial: boolean): Particle => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 1.2,
      z: initial ? Math.random() : 0,
      r: 1 + Math.random() * 2.5,
      speed: 0.0016 + Math.random() * 0.0028,
      drift: (Math.random() - 0.5) * 0.0004,
      hue: Math.random() > 0.75 ? 42 : 158, // gold accents among emerald
    });
    for (let i = 0; i < COUNT; i++) particles.push(spawn(true));

    const step = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height);

      for (const p of particles) {
        p.z += p.speed;
        p.x += p.drift;
        if (p.z >= 1) {
          Object.assign(p, spawn(false));
          continue;
        }
        // Perspective projection: closer particles spread out and grow
        const persp = 0.12 / (1 - p.z);
        const sx = cx + p.x * persp * scale;
        const sy = cy + p.y * persp * scale + Math.sin(p.z * Math.PI * 2) * 12;
        const radius = p.r * (0.3 + p.z * 2.2) * (window.devicePixelRatio * 0.6);
        const alpha = Math.sin(p.z * Math.PI) * 0.75;

        const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius * 3);
        grad.addColorStop(0, `hsla(${p.hue}, 70%, 60%, ${alpha})`);
        grad.addColorStop(1, `hsla(${p.hue}, 70%, 50%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, radius * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(step);
    };
    step();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
