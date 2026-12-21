"use client";
import { useEffect, useRef } from "react";

const InteractiveBackground = ({ size = 60 }) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let x = 50;
    let y = 50;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--gx", `${x}%`);
      el.style.setProperty("--gy", `${y}%`);
    };
    const move = (e: MouseEvent) => {
      x = (e.clientX / window.innerWidth) * 100;
      y = (e.clientY / window.innerHeight) * 100;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-0 -z-10"
      style={{
        background: `radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(248,101,49,0.15), rgba(196,47,53,0.12), rgba(19,50,79,0.12), rgba(0,0,0,0.95) ${size}%, #000000 100%)`,
      }}
    />
  );
};

export default InteractiveBackground;
