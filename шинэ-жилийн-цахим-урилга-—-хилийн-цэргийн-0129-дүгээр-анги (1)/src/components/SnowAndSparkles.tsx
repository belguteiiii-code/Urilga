import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  isCrystal: boolean;
  rotation: number;
  rotSpeed: number;
}

interface Sparkle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  twinkleSpeed: number;
  phase: number;
  hue: 'gold' | 'silver';
}

interface FireworkParticle {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

const FIREWORK_PALETTES = [
  ['#FFF7CC', '#FFE27A', '#F5C542', '#D99B26'],
  ['#FFFFFF', '#FFF0B2', '#F5C542', '#FF6B7D'],
  ['#FFF8D6', '#FFD95A', '#F0A82E', '#FFE999'],
];

export function triggerFireworkBurst(x?: number, y?: number) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('invitation:firework', {
      detail: {
        x: x ?? window.innerWidth * (0.2 + Math.random() * 0.6),
        y: y ?? window.innerHeight * (0.16 + Math.random() * 0.34),
      },
    })
  );
}

export function triggerFireworkSalute(count = 4) {
  if (typeof window === 'undefined') return;
  for (let i = 0; i < count; i++) {
    window.setTimeout(() => {
      triggerFireworkBurst(
        window.innerWidth * (0.18 + ((i + 0.5) / count) * 0.64 + (Math.random() - 0.5) * 0.08),
        window.innerHeight * (0.18 + Math.random() * 0.28)
      );
    }, i * 320);
  }
}

export function SnowAndSparkles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const isMobile = width < 640;
    const snowCount = prefersReduced ? 28 : isMobile ? 60 : 105;
    const sparkleCount = prefersReduced ? 16 : isMobile ? 26 : 50;

    const snowflakes: Snowflake[] = Array.from({ length: snowCount }, () => {
      const isCrystal = Math.random() > 0.78;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isCrystal ? 2.6 + Math.random() * 3.8 : 0.9 + Math.random() * 2.5,
        speedY: isCrystal ? 18 + Math.random() * 26 : 14 + Math.random() * 32,
        swayAmp: 8 + Math.random() * 20,
        swayFreq: 0.4 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        opacity: isCrystal ? 0.35 + Math.random() * 0.4 : 0.25 + Math.random() * 0.52,
        isCrystal,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.6,
      };
    });

    const sparkles: Sparkle[] = Array.from({ length: sparkleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.0 + Math.random() * 2.3,
      speedY: -(5 + Math.random() * 14),
      speedX: (Math.random() - 0.5) * 7,
      opacity: 0.25 + Math.random() * 0.68,
      twinkleSpeed: 1.1 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.25 ? 'gold' : 'silver',
    }));

    const fireworks: FireworkParticle[] = [];

    const spawnBurst = (cx: number, cy: number) => {
      if (prefersReduced) return;
      const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
      const count = isMobile ? 42 : 64;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speed = 65 + Math.random() * 185;
        fireworks.push({
          x: cx,
          y: cy,
          prevX: cx,
          prevY: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 20,
          life: 0,
          maxLife: 1.1 + Math.random() * 0.85,
          size: 1.4 + Math.random() * 2.1,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
      // Inner glittering core ring
      const coreCount = isMobile ? 16 : 24;
      for (let i = 0; i < coreCount; i++) {
        const angle = (Math.PI * 2 * i) / coreCount + Math.random() * 0.25;
        const speed = 25 + Math.random() * 68;
        fireworks.push({
          x: cx,
          y: cy,
          prevX: cx,
          prevY: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 0.7 + Math.random() * 0.5,
          size: 1.6 + Math.random() * 1.4,
          color: '#FFF9DE',
        });
      }
    };

    const handleFireworkEvent = (e: Event) => {
      const custom = e as CustomEvent<{ x: number; y: number }>;
      if (custom.detail) {
        spawnBurst(custom.detail.x, custom.detail.y);
      }
    };

    window.addEventListener('invitation:firework', handleFireworkEvent);

    const drawCrystal = (x: number, y: number, r: number, rot: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.strokeStyle = `rgba(235, 244, 255, ${alpha.toFixed(3)})`;
      ctx.lineWidth = Math.max(0.65, r * 0.16);
      ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(-r * 0.28, -r * 0.78);
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(r * 0.28, -r * 0.78);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawSparkle = (s: Sparkle, twinkle: number) => {
      const alpha = s.opacity * (0.3 + 0.7 * twinkle);
      const glowRadius = s.radius * 4.2;
      const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, glowRadius);

      if (s.hue === 'gold') {
        grad.addColorStop(0, `rgba(255, 246, 200, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.32, `rgba(229, 193, 104, ${(alpha * 0.52).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(229, 193, 104, 0)');
      } else {
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(195, 220, 255, ${(alpha * 0.45).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(195, 220, 255, 0)');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(s.x, s.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      if (twinkle > 0.72 && s.radius > 1.7) {
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.strokeStyle =
          s.hue === 'gold'
            ? `rgba(255, 244, 196, ${(alpha * 0.85).toFixed(3)})`
            : `rgba(240, 248, 255, ${(alpha * 0.8).toFixed(3)})`;
        ctx.lineWidth = 0.75;
        const arm = s.radius * 2.5 * twinkle;
        ctx.beginPath();
        ctx.moveTo(-arm, 0);
        ctx.lineTo(arm, 0);
        ctx.moveTo(0, -arm);
        ctx.lineTo(0, arm);
        ctx.stroke();
        ctx.restore();
      }
    };

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      // Floating golden & silver sparkles
      for (const s of sparkles) {
        if (!prefersReduced) {
          s.y += s.speedY * dt;
          s.x += (s.speedX + Math.sin(elapsed * 0.6 + s.phase) * 5) * dt;
          if (s.y < -20) {
            s.y = height + 18;
            s.x = Math.random() * width;
          }
          if (s.x < -20) s.x = width + 18;
          if (s.x > width + 20) s.x = -18;
        }
        const twinkle = 0.5 + 0.5 * Math.sin(elapsed * s.twinkleSpeed + s.phase);
        drawSparkle(s, twinkle);
      }

      // Realistic falling snowflakes
      for (const f of snowflakes) {
        if (!prefersReduced) {
          f.y += f.speedY * dt;
          f.rotation += f.rotSpeed * dt;
          if (f.y > height + 16) {
            f.y = -16;
            f.x = Math.random() * width;
          }
        }
        const drawX =
          f.x + (prefersReduced ? 0 : Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp);

        if (f.isCrystal) {
          drawCrystal(drawX, f.y, f.radius, f.rotation, f.opacity);
        } else {
          const grad = ctx.createRadialGradient(drawX, f.y, 0, drawX, f.y, f.radius * 1.45);
          grad.addColorStop(0, `rgba(248, 252, 255, ${f.opacity.toFixed(3)})`);
          grad.addColorStop(1, 'rgba(215, 232, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(drawX, f.y, f.radius * 1.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Interactive New Year fireworks bursts
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const p = fireworks[i];
        p.prevX = p.x;
        p.prevY = p.y;
        p.life += dt;
        if (p.life >= p.maxLife) {
          fireworks.splice(i, 1);
          continue;
        }

        const drag = Math.pow(0.28, dt);
        p.vx *= drag;
        p.vy = p.vy * drag + 95 * dt; // delicate gravity arc
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const progress = p.life / p.maxLife;
        const alpha = Math.pow(1 - progress, 1.45);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(0.9, p.size * (1 - progress * 0.45));
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.prevX, p.prevY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.85, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('invitation:firework', handleFireworkEvent);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
