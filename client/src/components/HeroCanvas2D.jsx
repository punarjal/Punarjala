import { useEffect, useRef } from "react";

const WAVEFORMS = [
  { stroke: "rgba(158, 210, 250, 0.9)", fill: "rgba(158, 210, 250, 0.55)", lineWidth: 1.5, amp: 16, freq: 0.0045, speed: 0.55, baseY: 0.32, phase: 0.0 },
  { stroke: "rgba(56, 152, 236, 0.95)", fill: "rgba(56, 152, 236, 0.65)", lineWidth: 1.8, amp: 15, freq: 0.0055, speed: 0.72, baseY: 0.48, phase: 1.5 },
  { stroke: "rgba(36, 107, 196, 0.95)", fill: "rgba(36, 107, 196, 0.8)", lineWidth: 2.0, amp: 13, freq: 0.0065, speed: 0.85, baseY: 0.64, phase: 3.1 },
  { stroke: "rgba(22, 46, 122, 1)", fill: "rgba(22, 46, 122, 0.95)", lineWidth: 2.0, amp: 10, freq: 0.0075, speed: 0.95, baseY: 0.8, phase: 4.6 },
];

export default function HeroCanvas2D({ className = "hero-canvas-2d" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let pointerOffset = 0;
    let targetOffset = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const parentWidth = canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width || parentWidth, 300);
      height = Math.max(rect.height || 125, 100);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onPointerMove = (e) => {
      if (!width) return;
      targetOffset = (e.clientX / width - 0.5) * 1.6;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const getWaveY = (x, wave, t) => {
      const yCenter = height * wave.baseY;
      return (
        yCenter +
        Math.sin(x * wave.freq + t * wave.speed + wave.phase + pointerOffset) * wave.amp +
        Math.cos(x * wave.freq * 0.55 - t * wave.speed * 0.65 + wave.phase) * (wave.amp * 0.45)
      );
    };

    const drawFrame = (t) => {
      ctx.clearRect(0, 0, width, height);
      pointerOffset += (targetOffset - pointerOffset) * 0.06;

      for (let i = 0; i < WAVEFORMS.length; i += 1) {
        const wave = WAVEFORMS[i];

        ctx.beginPath();
        for (let x = 0; x <= width; x += 8) {
          const y = getWaveY(x, wave, t);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = wave.stroke;
        ctx.lineWidth = wave.lineWidth;
        ctx.stroke();

        if (wave.fill) {
          ctx.lineTo(width, height);
          ctx.lineTo(0, height);
          ctx.closePath();
          ctx.fillStyle = wave.fill;
          ctx.fill();
        }
      }
    };

    let frameId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;
      drawFrame(elapsed);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
