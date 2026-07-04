import { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
  radius: number;
  speed: number;
  angle: number;
  opacity: number;
  type: 'scan' | 'paw' | 'dot';
}

export default function RadarBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<Point[]>([]);
  const scanAngleRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const centerX = () => canvas.width / 2;
    const centerY = () => canvas.height / 2;
    const maxRadius = () => Math.max(canvas.width, canvas.height) * 0.6;

    // Initialize points
    if (pointsRef.current.length === 0) {
      for (let i = 0; i < 30; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * maxRadius() * 0.8;
        pointsRef.current.push({
          x: centerX() + Math.cos(angle) * radius,
          y: centerY() + Math.sin(angle) * radius,
          radius: Math.random() * 3 + 1,
          speed: Math.random() * 0.5 + 0.2,
          angle: Math.random() * Math.PI * 2,
          opacity: Math.random() * 0.6 + 0.2,
          type: Math.random() > 0.7 ? 'paw' : Math.random() > 0.5 ? 'dot' : 'scan',
        });
      }
    }

    const drawGrid = () => {
      const gridSize = 60;
      ctx.strokeStyle = 'rgba(220, 38, 38, 0.04)';
      ctx.lineWidth = 1;

      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    const drawRings = () => {
      const cx = centerX();
      const cy = centerY();
      const maxR = maxRadius() * 0.5;

      for (let r = 80; r < maxR; r += 80) {
        ctx.strokeStyle = `rgba(220, 38, 38, ${0.05 * (1 - r / maxR)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const drawRadarScan = () => {
      const cx = centerX();
      const cy = centerY();
      const maxR = maxRadius() * 0.5;

      // Sweep arc
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
      gradient.addColorStop(0, 'rgba(220, 38, 38, 0)');
      gradient.addColorStop(0.5, 'rgba(220, 38, 38, 0.03)');
      gradient.addColorStop(1, 'rgba(220, 38, 38, 0.08)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, maxR, scanAngleRef.current, scanAngleRef.current + Math.PI * 0.3);
      ctx.closePath();
      ctx.fill();

      // Leading line
      const lineX = cx + Math.cos(scanAngleRef.current) * maxR;
      const lineY = cy + Math.sin(scanAngleRef.current) * maxR;
      ctx.strokeStyle = 'rgba(220, 38, 38, 0.3)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(lineX, lineY);
      ctx.stroke();
    };

    const drawPoints = () => {
      pointsRef.current.forEach((point) => {
        // Move points
        point.angle += point.speed * 0.01;
        const wobble = Math.sin(point.angle * 3) * 2;
        const px = point.x + Math.cos(point.angle) * wobble;
        const py = point.y + Math.sin(point.angle) * wobble;

        if (point.type === 'paw') {
          // Draw paw print
          ctx.fillStyle = `rgba(220, 38, 38, ${point.opacity * 0.3})`;
          // Main pad
          ctx.beginPath();
          ctx.arc(px, py, point.radius * 1.5, 0, Math.PI * 2);
          ctx.fill();
          // Toes
          for (let i = -1; i <= 1; i++) {
            ctx.beginPath();
            ctx.arc(px + i * 4, py - 4, point.radius * 0.6, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (point.type === 'dot') {
          ctx.fillStyle = `rgba(220, 38, 38, ${point.opacity * 0.5})`;
          ctx.beginPath();
          ctx.arc(px, py, point.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Scan ring
          ctx.strokeStyle = `rgba(220, 38, 38, ${point.opacity * 0.2})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(px, py, point.radius * 3, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Pulse effect
        const pulseRadius = point.radius * 4 + Math.sin(Date.now() * 0.002 * point.speed) * 3;
        ctx.strokeStyle = `rgba(220, 38, 38, ${point.opacity * 0.1})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(px, py, pulseRadius, 0, Math.PI * 2);
        ctx.stroke();
      });
    };

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawGrid();
      drawRings();
      drawRadarScan();
      drawPoints();

      scanAngleRef.current += 0.008;
      if (scanAngleRef.current > Math.PI * 2) {
        scanAngleRef.current = 0;
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
