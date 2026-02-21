import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

const BackgroundEffects = () => {
  const { theme } = useTheme();
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let elements = [];

    if (theme === 'dark') {
      // =================== STARS ===================
      for (let i = 0; i < 80; i++) {
        elements.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 2 + 0.5,
          baseOpacity: Math.random() * 0.6 + 0.4,
          speed: Math.random() * 0.02 + 0.01,
          phase: Math.random() * Math.PI * 2,
        });
      }

      const drawStars = (time) => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        elements.forEach((s) => {
          const twinkle = Math.sin(time * s.speed + s.phase) * 0.4 + 0.6;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${s.baseOpacity * twinkle})`;
          ctx.fill();

          // Subtle glow for bigger stars
          if (s.r > 1.5) {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(140, 180, 255, ${0.08 * twinkle})`;
            ctx.fill();
          }
        });
        animFrameRef.current = requestAnimationFrame(drawStars);
      };
      animFrameRef.current = requestAnimationFrame(drawStars);

    } else {
      // =================== CLOUDS ===================
      for (let i = 0; i < 8; i++) {
        elements.push({
          x: Math.random() * canvas.width * 1.5 - canvas.width * 0.25,
          y: Math.random() * canvas.height * 0.6,
          w: Math.random() * 200 + 120,
          speed: Math.random() * 0.3 + 0.1,
          opacity: Math.random() * 0.25 + 0.08,
        });
      }

      const drawCloud = (cx, cy, w, opacity) => {
        const h = w * 0.4;
        ctx.fillStyle = `rgba(180, 200, 220, ${opacity})`;

        // Main body
        ctx.beginPath();
        ctx.ellipse(cx, cy, w * 0.5, h * 0.35, 0, 0, Math.PI * 2);
        ctx.fill();

        // Top bumps
        ctx.beginPath();
        ctx.ellipse(cx - w * 0.15, cy - h * 0.25, w * 0.22, h * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(cx + w * 0.12, cy - h * 0.2, w * 0.28, h * 0.35, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(cx + w * 0.3, cy - h * 0.05, w * 0.15, h * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
      };

      const drawClouds = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        elements.forEach((c) => {
          drawCloud(c.x, c.y, c.w, c.opacity);
          c.x += c.speed;
          // Wrap around when cloud goes off-screen to the right
          if (c.x - c.w > canvas.width) {
            c.x = -c.w;
            c.y = Math.random() * canvas.height * 0.6;
          }
        });
        animFrameRef.current = requestAnimationFrame(drawClouds);
      };
      animFrameRef.current = requestAnimationFrame(drawClouds);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ width: '100%', height: '100%' }}
    />
  );
};

export default BackgroundEffects;
