"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ABOUT =
  "E-Summit’27: Dawn of the Defiant is the annual startup summit of IIT (BHU) Varanasi, organised by E-Cell. For three days, founders pitch to investors, startups demo their products on the expo floor and students compete across ten competitions. Join us from 29 to 31 January 2027, as the defiant rise again.";

type Dots = { draw: (p: number) => void };

async function buildDots(stage: HTMLElement, canvas: HTMLCanvasElement): Promise<Dots | null> {
  await document.fonts.ready;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const box = stage.getBoundingClientRect();
  const mobile = box.width < 768;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = (canvas.width = Math.round(box.width * dpr));
  const H = (canvas.height = Math.round(box.height * dpr));

  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const o = off.getContext("2d", { willReadFrequently: true });
  if (!o) return null;
  o.fillStyle = "#fff";
  o.textBaseline = "alphabetic";
  const words = stage.querySelectorAll<HTMLElement>("[data-dot]");
  words.forEach((el) => {
    const s = getComputedStyle(el);
    const size = parseFloat(s.fontSize) * dpr;
    o.font = `${s.fontWeight} ${size}px ${s.fontFamily}`;
    (o as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${(parseFloat(s.letterSpacing) || 0) * dpr}px`;
    const r = el.getBoundingClientRect();
    const m = o.measureText(el.textContent || "");
    const asc = m.fontBoundingBoxAscent ?? size * 0.8;
    const desc = m.fontBoundingBoxDescent ?? size * 0.2;
    const lh = r.height * dpr;
    const baseline = (r.top - box.top) * dpr + (lh - (asc + desc)) / 2 + asc;
    o.fillText((el.textContent || "").replace(/ /g, " "), (r.left - box.left) * dpr, baseline);
  });

  const data = o.getImageData(0, 0, W, H).data;
  const wm = words[0]?.getBoundingClientRect();
  const wmTop = wm ? (wm.top - box.top) * dpr : 0;
  const wmBot = wm ? (wm.bottom - box.top) * dpr : 0;
  const gap = Math.max(1, Math.round((mobile ? 2.4 : 1.7) * dpr));
  const tx: number[] = [];
  const ty: number[] = [];
  const tone: number[] = [];
  for (let y = 0; y < H; y += gap) {
    for (let x = 0; x < W; x += gap) {
      if (data[(y * W + x) * 4 + 3] > 120) {
        tx.push(x);
        ty.push(y);
        if (y >= wmTop && y <= wmBot) tone.push(1 + Math.min(2, Math.floor(((y - wmTop) / (wmBot - wmTop + 1)) * 3)));
        else tone.push(0);
      }
    }
  }
  const n = tx.length;
  const sx = new Float32Array(n);
  const sy = new Float32Array(n);
  const delay = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const d = (0.35 + Math.random() * 0.8) * Math.max(W, H) * 0.55;
    sx[i] = tx[i] + Math.cos(a) * d;
    sy[i] = ty[i] + Math.sin(a) * d * 0.6;
    delay[i] = Math.random() * 0.45 + (tx[i] / W) * 0.12;
  }
  const colors = ["rgba(255,255,255,0.9)", "#FFFFFF", "#FFD9B0", "#F86531"];
  const dot = Math.max(1, Math.round(1.15 * dpr));
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);

  const draw = (p: number) => {
    ctx.clearRect(0, 0, W, H);
    if (p <= 0) return;
    for (let c = 0; c < colors.length; c++) {
      ctx.fillStyle = colors[c];
      for (let i = 0; i < n; i++) {
        if (tone[i] !== c) continue;
        const k = Math.min(1, Math.max(0, (p - delay[i]) / 0.42));
        const e = ease(k);
        const swirl = (1 - e) * 26 * dpr * Math.sin(i * 12.9898);
        ctx.globalAlpha = 0.15 + 0.85 * e;
        ctx.fillRect(sx[i] + (tx[i] - sx[i]) * e + swirl, sy[i] + (ty[i] - sy[i]) * e, dot, dot);
      }
    }
    ctx.globalAlpha = 1;
  };
  return { draw };
}

export default function Hero() {
  const root = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const el = root.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!el || !stage || !canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dots | null = null;
    const progress = { p: 0 };
    let alive = true;
    const rebuild = () =>
      buildDots(stage, canvas).then((d) => {
        if (!alive) return;
        dots = d;
        dots?.draw(progress.p);
      });

    const ctx = gsap.context(() => {
      gsap.from(".h-lockup > *", { opacity: 0, y: 40, filter: "blur(10px)", duration: 1.4, ease: "expo.out", stagger: 0.12, delay: 0.2 });
      gsap.from(".h-scene", { opacity: 0, scale: 1.12, duration: 2.6, ease: "expo.out" });
      if (reduce) {
        gsap.set(".h-dom", { opacity: 1 });
        return;
      }
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: el, start: "top top", end: "+=380%", pin: true, scrub: 1, anticipatePin: 1 },
      });
      tl.to(".h-lockup", { opacity: 0, y: -80, scale: 0.9, filter: "blur(8px)", duration: 1 }, 0.3)
        .to(".h-scene", { scale: 1.35, opacity: 0.16, duration: 2.2 }, 0.3)
        .fromTo(".h-s1", { opacity: 0, y: 80, scale: 0.94, filter: "blur(10px)" }, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1 }, 1.1)
        .to(".h-s1", { opacity: 0, y: -80, filter: "blur(10px)", duration: 1 }, 2.4)
        .fromTo(".h-s2", { opacity: 0, y: 80, scale: 0.94, filter: "blur(10px)" }, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1 }, 3.0)
        .to(".h-s2", { opacity: 0, y: -80, filter: "blur(10px)", duration: 1 }, 4.3)
        .to(".h-scene", { opacity: 0, duration: 0.8 }, 4.3)
        .fromTo(".h-bird", { yPercent: 45, scale: 0.78, opacity: 0 }, { yPercent: 0, scale: 1, opacity: 1, duration: 1.8, ease: "power3.out" }, 4.8)
        .fromTo(".h-canvas", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 4.9)
        .to(progress, { p: 1, duration: 2.4, ease: "none", onUpdate: () => dots?.draw(progress.p) }, 4.9)
        .to(".h-dom", { opacity: 1, duration: 0.35 }, 7.2)
        .to(".h-canvas", { opacity: 0, duration: 0.35 }, 7.25)
        .to({}, { duration: 1.1 });
    }, el);

    if (!reduce) rebuild();
    let t = 0;
    const onResize = () => {
      window.clearTimeout(t);
      t = window.setTimeout(rebuild, 250);
    };
    window.addEventListener("resize", onResize);
    return () => {
      alive = false;
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} aria-labelledby="h-title" className="pv-hero relative h-[100svh] overflow-hidden bg-[#020407]">
      <div aria-hidden="true" className="h-scene absolute inset-0">
        <picture>
          <source type="image/avif" srcSet="/brand/phoenix/scene-900.avif 900w, /brand/phoenix/scene-1536.avif 1536w" sizes="100vw" />
          <img
            src="/brand/phoenix/scene-1536.webp"
            srcSet="/brand/phoenix/scene-900.webp 900w, /brand/phoenix/scene-1536.webp 1536w"
            sizes="100vw"
            width={1536}
            height={1024}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[32%_40%] opacity-[0.8]"
          />
        </picture>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_42%_34%_at_50%_44%,rgba(2,4,7,0.72)_0%,rgba(2,4,7,0.35)_60%,rgba(2,4,7,0)_100%),radial-gradient(ellipse_80%_70%_at_50%_45%,rgba(2,4,7,0)_40%,#020407_100%)]" />
      </div>

      <div className="h-lockup absolute inset-0 z-10 flex flex-col items-center justify-center px-5 pt-16 text-center">
        <p className="pv-sub mb-6 text-[12px] sm:text-[13px]">E-Cell, IIT (BHU) presents</p>
        <h1 id="h-title" className="sr-only">
          E-Summit’27: Dawn of the Defiant
        </h1>
        <img
          src="/brand/logo-main.webp"
          width={640}
          height={217}
          alt=""
          className="h-auto w-[min(68vw,40rem)] [filter:drop-shadow(0_10px_40px_rgba(0,0,0,0.9))] sm:w-[min(80vw,40rem)]"
        />
        <p className="pv-sub mt-7 text-[13px] sm:text-[15px]">29 – 31 January 2027 · IIT (BHU) Varanasi</p>
        <div className="mt-9 flex gap-4">
          <Link href="/payment?type=esummit" className="pv-outline-btn">
            Buy pass
          </Link>
          <Link href="/payment?type=StartupExpo" className="pv-outline-btn">
            Book expo stall
          </Link>
        </div>
      </div>

      <div className="h-s1 pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center opacity-0">
        <p className="pv-sub text-[14px] sm:text-[clamp(1rem,2vw,1.8rem)]">The startup summit of</p>
        <p className="pv-statement mt-3">IIT (BHU) Varanasi</p>
      </div>
      <div className="h-s2 pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center opacity-0">
        <p className="pv-sub text-[14px] sm:text-[clamp(1rem,2vw,1.8rem)]">Rise with the</p>
        <p className="pv-statement mt-3">
          Dawn of
          <br />
          the defiant
        </p>
      </div>

      <div className="h-bird-wrap pointer-events-none absolute inset-0 z-[6] flex items-end justify-center">
        <picture className="h-bird block w-[min(80vw,31rem)] opacity-0">
          <source type="image/avif" srcSet="/brand/phoenix/phoenix-820.avif 820w, /brand/phoenix/phoenix-1536.avif 1536w" sizes="(min-width: 1024px) 31rem, 80vw" />
          <img
            src="/brand/phoenix/phoenix-1536.webp"
            srcSet="/brand/phoenix/phoenix-820.webp 820w, /brand/phoenix/phoenix-1536.webp 1536w"
            sizes="(min-width: 1024px) 31rem, 80vw"
            width={1536}
            height={1024}
            alt=""
            loading="lazy"
            className="h-auto w-full"
          />
        </picture>
      </div>
      <div ref={stageRef} className="h-stage pointer-events-none absolute inset-0 z-10 flex flex-col items-center px-5 pt-[10vh] text-center">
        <canvas ref={canvasRef} aria-hidden="true" className="h-canvas absolute inset-0 h-full w-full opacity-0" />
        <div className="h-dom relative flex flex-col items-center opacity-0">
          <p className="pv-wordmark">
            <span data-dot>E-SUMMIT’27</span>
          </p>
          <p className="pv-story mt-6 max-w-[68rem]">
            {ABOUT.split(" ").map((w, i) => (
              <span key={i} data-dot className="inline-block">
                {w}&nbsp;
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
