import { useEffect, useRef } from "react";

const TINTS = [
  [126, 206, 214],
  [142, 168, 224],
  [176, 150, 216],
] as const;

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  tint: number;
  depth: number;
  phase: number;
};

function countFor(width: number) {
  if (width < 640) return 36;
  if (width < 1024) return 56;
  return 78;
}

function makeNode(width: number, height: number): Node {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.16,
    vy: (Math.random() - 0.5) * 0.16,
    r: 1 + Math.random() * 1.35,
    tint: Math.floor(Math.random() * TINTS.length),
    depth: 0.42 + Math.random() * 0.58,
    phase: Math.random() * Math.PI * 2,
  };
}

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, influence: 0, inside: false };
    let nodes: Node[] = [];
    let width = 0;
    let height = 0;
    let visible = false;
    let frame = 0;
    let running = false;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width < 2 || height < 2) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextCount = countFor(width);
      if (nodes.length > nextCount) nodes = nodes.slice(0, nextCount);
      while (nodes.length < nextCount) nodes.push(makeNode(width, height));
      for (const node of nodes) {
        if (node.x > width) node.x = Math.random() * width;
        if (node.y > height) node.y = Math.random() * height;
      }
    };

    const step = (now: number, move: boolean) => {
      const reach = width < 640 ? 110 : 168;
      const linkDistance = width < 640 ? 88 : 128;

      if (move) {
        for (const node of nodes) {
          node.vx += Math.sin(now * 0.00025 + node.phase) * 0.011;
          node.vy += Math.cos(now * 0.00021 + node.phase * 1.7) * 0.011;

          if (pointer.influence > 0.01) {
            const dx = pointer.x - node.x;
            const dy = pointer.y - node.y;
            const distance = Math.hypot(dx, dy) || 1;
            if (distance < reach) {
              const falloff = (1 - distance / reach) * pointer.influence * node.depth;
              node.vx += (dx / distance) * falloff * 0.042;
              node.vy += (dy / distance) * falloff * 0.042;
              if (distance < 40) {
                node.vx -= (dx / distance) * falloff * 0.07;
                node.vy -= (dy / distance) * falloff * 0.07;
              }
            }
          }

          node.vx *= 0.986;
          node.vy *= 0.986;
          const speed = Math.hypot(node.vx, node.vy);
          if (speed > 0.52) {
            node.vx = (node.vx / speed) * 0.52;
            node.vy = (node.vy / speed) * 0.52;
          }

          node.x += node.vx;
          node.y += node.vy;
          if (node.x < -24) node.x = width + 24;
          if (node.x > width + 24) node.x = -24;
          if (node.y < -24) node.y = height + 24;
          if (node.y > height + 24) node.y = -24;
        }
      }

      context.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          if (distance > linkDistance) continue;

          let alpha = (1 - distance / linkDistance) * 0.22 * Math.min(a.depth, b.depth);
          if (pointer.influence > 0.01) {
            const midX = (a.x + b.x) / 2;
            const midY = (a.y + b.y) / 2;
            const fromPointer = Math.hypot(midX - pointer.x, midY - pointer.y);
            if (fromPointer < reach) {
              alpha += (1 - fromPointer / reach) * 0.16 * pointer.influence;
            }
          }

          context.strokeStyle = `rgba(168, 196, 224, ${alpha})`;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }

      for (const node of nodes) {
        const [red, green, blue] = TINTS[node.tint];
        const alpha = 0.28 + node.depth * 0.42;
        if (node.depth > 0.82) {
          context.fillStyle = `rgba(${red}, ${green}, ${blue}, 0.08)`;
          context.beginPath();
          context.arc(node.x, node.y, node.r * 5.5, 0, Math.PI * 2);
          context.fill();
        }
        context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
        context.beginPath();
        context.arc(node.x, node.y, node.r * node.depth, 0, Math.PI * 2);
        context.fill();
      }

      if (pointer.influence > 0.01) {
        const glow = context.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          170,
        );
        glow.addColorStop(0, `rgba(150, 206, 220, ${0.14 * pointer.influence})`);
        glow.addColorStop(0.42, `rgba(150, 140, 214, ${0.05 * pointer.influence})`);
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
        context.fillStyle = glow;
        context.fillRect(pointer.x - 170, pointer.y - 170, 340, 340);
      }
    };

    let alive = true;

    const tick = (now: number) => {
      if (!alive || !running) return;
      if (motion.matches || document.hidden || !visible) {
        running = false;
        if (motion.matches) step(0, false);
        return;
      }
      pointer.influence += ((pointer.inside ? 1 : 0) - pointer.influence) * 0.06;
      step(now, true);
      if (!alive || !running) return;
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || motion.matches || !visible || document.hidden) return;
      running = true;
      frame = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frame);
    };

    const drawStill = () => {
      pointer.influence = 0;
      step(0, false);
    };

    const sync = () => {
      resize();
      if (motion.matches) {
        stop();
        drawStill();
        return;
      }
      if (visible && !document.hidden) start();
      else stop();
    };

    const onMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.inside = true;
    };

    const onLeave = () => {
      pointer.inside = false;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 },
    );

    resize();
    observer.observe(host);
    if (motion.matches) drawStill();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (motion.matches) drawStill();
    });
    resizeObserver.observe(host);

    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointercancel", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", sync);

    return () => {
      alive = false;
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointercancel", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
