import { useEffect, useRef, useState } from 'react';

const COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
  '#BB8FCE', '#85C1E9', '#F8B500', '#00CED1',
  '#FF69B4', '#32CD32', '#FFD700', '#FF4500',
  '#00FA9A', '#DA70D6', '#1E90FF', '#FF6347',
  '#40E0D0', '#EE82EE', '#F0E68C', '#90EE90',
  '#FFA07A', '#87CEFA',
];

const NOTES = [
  261.63, 277.18, 293.66, 311.13, 329.63, 349.23,
  369.99, 392.00, 415.30, 440.00, 466.16, 493.88,
  523.25, 554.37, 587.33, 622.25, 659.25, 698.46,
  739.99, 783.99, 830.61, 880.00, 932.33, 987.77,
  1046.50, 1108.73,
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  life: number;
  maxLife: number;
  shape: 'circle' | 'square' | 'triangle';
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  life: number;
  maxLife: number;
}

export function Patatap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const animationRef = useRef<number>();
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect() || { width: window.innerWidth, height: window.innerHeight };
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      setCanvasSize({ width: canvas.width, height: canvas.height });
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current = particlesRef.current.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15;
        p.life -= 1;

        const alpha = p.life / p.maxLife;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;

        ctx.beginPath();
        if (p.shape === 'circle') {
          ctx.arc(p.x, p.y, p.radius * alpha, 0, Math.PI * 2);
        } else if (p.shape === 'square') {
          const size = p.radius * 2 * alpha;
          ctx.rect(p.x - size / 2, p.y - size / 2, size, size);
        } else {
          const size = p.radius * 2 * alpha;
          ctx.moveTo(p.x, p.y - size / 2);
          ctx.lineTo(p.x + size / 2, p.y + size / 2);
          ctx.lineTo(p.x - size / 2, p.y + size / 2);
          ctx.closePath();
        }
        ctx.fill();

        return p.life > 0;
      });

      ripplesRef.current = ripplesRef.current.filter((r) => {
        r.life -= 1;
        const progress = 1 - r.life / r.maxLife;
        const alpha = (1 - progress) * 0.5;
        const radius = r.maxRadius * progress;

        ctx.globalAlpha = alpha;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.stroke();

        return r.life > 0;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationRef.current!);
  }, [canvasSize.width, canvasSize.height]);

  const playSound = (frequency: number, type: OscillatorType = 'sine') => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.5, ctx.currentTime + 0.3);

    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.3);
  };

  const createParticles = (x: number, y: number, color: string) => {
    const count = 30 + Math.random() * 20;
    const shapes: Particle['shape'][] = ['circle', 'square', 'triangle'];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 / count) * i + Math.random() * 0.5;
      const speed = 2 + Math.random() * 6;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        radius: 3 + Math.random() * 8,
        color,
        life: 40 + Math.random() * 40,
        maxLife: 40 + Math.random() * 40,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      });
    }
  };

  const createRipple = (x: number, y: number, color: string) => {
    ripplesRef.current.push({
      x,
      y,
      radius: 0,
      maxRadius: 100,
      color,
      life: 30,
      maxLife: 30,
    });
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.repeat) return;

    const key = e.key.toUpperCase();
    const charCode = key.charCodeAt(0);
    if (charCode < 65 || charCode > 90) return;

    const index = charCode - 65;
    const color = COLORS[index % COLORS.length];
    const frequency = NOTES[index % NOTES.length];

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = rect.width / 2 + (Math.random() - 0.5) * 200;
    const y = rect.height / 2 + (Math.random() - 0.5) * 200;

    playSound(frequency, index % 3 === 0 ? 'sine' : index % 3 === 1 ? 'square' : 'triangle');
    createParticles(x * (window.devicePixelRatio || 1), y * (window.devicePixelRatio || 1), color);
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const index = Math.floor(Math.random() * NOTES.length);
    const color = COLORS[index % COLORS.length];
    const frequency = NOTES[index];

    const dpr = window.devicePixelRatio || 1;
    const canvasX = x * dpr;
    const canvasY = y * dpr;

    playSound(frequency, ['sine', 'square', 'triangle'][index % 3]);
    
    createParticles(canvasX, canvasY, color);
    createRipple(canvasX, canvasY, color);
    
    createBurst(canvasX, canvasY, color);
    createSparkles(canvasX, canvasY, color);
  };

  const createBurst = (x: number, y: number, color: string) => {
    const count = 12;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 / count) * i;
      const speed = 8 + Math.random() * 4;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 6 + Math.random() * 4,
        color,
        life: 30,
        maxLife: 30,
        shape: 'triangle',
      });
    }
  };

  const createSparkles = (x: number, y: number, color: string) => {
    const count = 20;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 3;
      particlesRef.current.push({
        x: x + (Math.random() - 0.5) * 40,
        y: y + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        radius: 1.5 + Math.random() * 2,
        color: '#FFFFFF',
        life: 20 + Math.random() * 20,
        maxLife: 20 + Math.random() * 20,
        shape: 'circle',
      });
    }
  };

  return (
    <div style={styles.container}>
      <canvas
        ref={canvasRef}
        onClick={handleClick}
        style={styles.canvas}
      />
      <div style={styles.hint}>
        Press <kbd>A</kbd>–<kbd>Z</kbd> keys or click anywhere
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: '100%',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a1a2e',
    fontFamily: 'system-ui, sans-serif',
    overflow: 'hidden',
  },
  canvas: {
    width: '100%',
    height: '100%',
    cursor: 'crosshair',
  },
  hint: {
    position: 'fixed',
    bottom: '2rem',
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: '1rem',
    pointerEvents: 'none',
    textAlign: 'center',
  },
};