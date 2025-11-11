import { useEffect, useRef } from "react";

export default function BackgroundFX() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const posRef = useRef({ x: window.innerWidth / 2, y: 100 });
  const targetRef = useRef({ x: posRef.current.x, y: posRef.current.y });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<
    Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }>
  >([]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
    };

    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.scale(dpr, dpr);
    };

    const addTrailParticle = () => {
      const hue = Math.floor((Date.now() / 40) % 360);
      particlesRef.current.push({
        x: posRef.current.x,
        y: posRef.current.y,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        life: 1,
        color: `hsl(${hue}, 85%, 60%)`,
      });
      if (particlesRef.current.length > 200) particlesRef.current.splice(0, particlesRef.current.length - 200);
    };

    const animate = () => {
      const lerp = 0.15;
      posRef.current.x += (targetRef.current.x - posRef.current.x) * lerp;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * lerp;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${posRef.current.x - 80}px, ${
          posRef.current.y - 80
        }px)`;
      }

      // particles
      addTrailParticle();
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          particlesRef.current.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.02;
          });
          particlesRef.current = particlesRef.current.filter((p) => p.life > 0);
          particlesRef.current.forEach((p) => {
            ctx.globalAlpha = Math.max(p.life, 0);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.globalAlpha = 1;
        }
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    const handleClick = () => {
      // burst
      for (let i = 0; i < 24; i++) {
        const angle = (i / 24) * Math.PI * 2;
        const speed = 2 + Math.random() * 1.5;
        particlesRef.current.push({
          x: posRef.current.x,
          y: posRef.current.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: `hsl(${Math.floor(Math.random() * 360)}, 90%, 60%)`,
        });
      }
    };

    window.addEventListener("mousemove", handleMouse);
    window.addEventListener("resize", resize);
    window.addEventListener("click", handleClick);
    resize();
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("resize", resize);
      window.removeEventListener("click", handleClick);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* Animated vibrant mesh background */}
      <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden animate-hue-rotate">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              "radial-gradient(40rem 40rem at 10% 10%, rgba(236,72,153,0.28), transparent 60%), radial-gradient(36rem 36rem at 90% 20%, rgba(99,102,241,0.30), transparent 60%), radial-gradient(46rem 46rem at 20% 90%, rgba(16,185,129,0.28), transparent 60%), radial-gradient(30rem 30rem at 85% 85%, rgba(251,191,36,0.25), transparent 60%)",
          }}
        />
        {/* subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #0f172a 1px, transparent 1px), linear-gradient(to bottom, #0f172a 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Cursor-follow glow */}
      {/* Cursor-follow glow */}
      <div
        ref={glowRef}
        className="pointer-events-none fixed top-0 left-0 -z-10 h-40 w-40 rounded-full blur-3xl bg-indigo-400/25"
        aria-hidden
      />

      {/* Trail canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 -z-10"
        aria-hidden
      />
    </>
  );
}

