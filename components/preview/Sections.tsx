"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { PARTNERS, PHOTOS, SPEAKERS_A, SPEAKERS_B } from "./content";
import { EVENTS, INVESTORS, type EventCard } from "./data";

gsap.registerPlugin(ScrollTrigger);

const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function usePauseOffscreen<T extends HTMLElement>(ref: React.RefObject<T | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.paused = "true";
    const io = new IntersectionObserver(([e]) => (el.dataset.paused = e.isIntersecting ? "false" : "true"));
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-rise]"), {
        opacity: 0,
        y: 50,
        filter: "blur(8px)",
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 80%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return ref;
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 data-rise className="pv-title text-center">
      {children}
    </h2>
  );
}

const COLLAGE = [
  ...PHOTOS,
  { src: "/gallery/IMG_5976 2.png", alt: "A full lecture hall during a session", caption: "Session" },
];
const SPOTS = [
  "left-[3%] top-[15%] w-[34vw] sm:w-[19vw]",
  "left-[8%] top-[60%] w-[30vw] sm:w-[16vw]",
  "left-[24%] top-[13%] hidden w-[13vw] sm:block",
  "left-[27%] top-[76%] hidden w-[14vw] sm:block",
  "right-[3%] top-[17%] w-[32vw] sm:w-[18vw]",
  "right-[7%] top-[62%] w-[34vw] sm:w-[17vw]",
  "right-[25%] top-[14%] hidden w-[12vw] sm:block",
  "right-[27%] top-[75%] hidden w-[14vw] sm:block",
];

const FLIGHT: [string, string][] = [
  ["34vw", "26vh"],
  ["30vw", "-16vh"],
  ["18vw", "30vh"],
  ["16vw", "-20vh"],
  ["-34vw", "24vh"],
  ["-30vw", "-18vh"],
  ["-18vw", "30vh"],
  ["-16vw", "-20vh"],
];

export function Collage() {
  const root = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "+=125%", pin: true, scrub: 1, anticipatePin: 1 },
      });
      tl.fromTo(".c-title", { opacity: 0.35, scale: 1.25, filter: "blur(8px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "power3.out" })
        .fromTo(
          ".c-tile",
          { opacity: 0, scale: 0.35, x: (i: number) => FLIGHT[i][0], y: (i: number) => FLIGHT[i][1] },
          { opacity: 1, scale: 1, x: 0, y: 0, duration: 1.2, stagger: 0.07, ease: "power3.out" },
          0.55,
        )
        .to({}, { duration: 0.2 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="c-title" className="relative h-[100svh] overflow-hidden bg-[#020407]">
      {COLLAGE.map((p, i) => (
        <div key={p.src} className={`c-tile absolute aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10 ${SPOTS[i]}`}>
          <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 20vw, 34vw" className="object-cover" />
          <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,4,7,0)_55%,rgba(2,4,7,0.6)_100%)]" />
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center">
        <h2 id="c-title" className="c-title pv-collage-title">
          Moments from
          <br />
          <span>past editions</span>
        </h2>
      </div>
    </section>
  );
}

function Orbit({ children }: { children: React.ReactNode }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  return (
    <div className="pv-orbit relative grid aspect-square w-[clamp(17rem,32vw,28rem)] place-items-center">
      <span className="pv-orbit-core absolute inset-[30%] rounded-full" aria-hidden="true" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="orb-arc" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFD2A1" />
            <stop offset="0.5" stopColor="#F86531" />
            <stop offset="1" stopColor="#F86531" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="pv-orb"><g className="pv-spin pv-spin-1">
          <circle cx="200" cy="200" r="194" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="1.5 9" />
          <circle cx="200" cy="6" r="3.5" fill="#FFD2A1" className="pv-orb-dot" />
        </g></g>
        <g className="pv-orb"><g className="pv-spin pv-spin-2">
          <circle cx="200" cy="200" r="160" fill="none" stroke="url(#orb-arc)" strokeWidth="1.6" strokeDasharray="420 585" strokeLinecap="round" />
          <circle cx="360" cy="200" r="5" fill="#F86531" className="pv-orb-dot" />
        </g></g>
        <g className="pv-orb"><g className="pv-spin pv-spin-3">
          {ticks.map((a) => (
            <line
              key={a}
              x1="200"
              y1={a % 30 === 0 ? 62 : 68}
              x2="200"
              y2="76"
              stroke={a % 30 === 0 ? "rgba(248,101,49,0.9)" : "rgba(255,255,255,0.22)"}
              strokeWidth={a % 30 === 0 ? 1.6 : 1}
              transform={`rotate(${a} 200 200)`}
            />
          ))}
        </g></g>
        <g className="pv-orb"><g className="pv-spin pv-spin-4">
          <circle cx="200" cy="200" r="104" fill="none" stroke="rgba(248,101,49,0.45)" strokeWidth="1" strokeDasharray="70 24 8 24" />
          <circle cx="200" cy="96" r="3" fill="#fff" className="pv-orb-dot" />
        </g></g>
      </svg>
      <div className="relative z-10 grid place-items-center">{children}</div>
    </div>
  );
}

function CountTo({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    let raf = 0;
    const fmt = (v: number) => `${Math.round(v).toLocaleString("en-IN")}+`;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / 2000);
          el.textContent = fmt(to * (1 - Math.pow(2, -10 * k)));
          if (k < 1) raf = requestAnimationFrame(step);
          else el.textContent = fmt(to);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref} className="pv-number tabular-nums">
      {to.toLocaleString("en-IN")}+
    </span>
  );
}

export function Cubes() {
  const ref = useRef<HTMLElement | null>(null);
  usePauseOffscreen(ref);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".pv-orbit-row").forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 78%" } });
        tl.from(row.querySelectorAll(".pv-orb"), { scale: 0.55, opacity: 0, rotate: -120, transformOrigin: "200px 200px", duration: 1.6, ease: "expo.out", stagger: 0.12 })
          .from(row.querySelectorAll(".pv-orbit-core, .pv-orbit-row img"), { scale: 0.6, opacity: 0, duration: 1.2, ease: "expo.out" }, 0.2)
          .from(row.querySelectorAll(".pv-lede"), { opacity: 0, y: 40, filter: "blur(8px)", duration: 1.1, ease: "expo.out" }, 0.3);
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} aria-label="E-Cell and E-Summit in numbers" className="relative overflow-hidden bg-[#020407] px-5 py-24 sm:px-10 lg:py-32">
      <div className="pv-glow-bg pointer-events-none absolute inset-x-0 bottom-[-40%] h-[80%]" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-[80rem] flex-col gap-24 lg:gap-28">
        <div className="pv-orbit-row grid items-center gap-12 lg:grid-cols-2">
          <div className="flex justify-center">
            <Orbit>
              <Image src="/brand/mark.webp" alt="" width={480} height={504} className="h-auto w-[clamp(5rem,9vw,8rem)]" />
            </Orbit>
          </div>
          <p className="pv-lede text-center lg:text-left">
            E-Cell, IIT (BHU) builds the startup culture on campus and gives the next generation of founders the room to begin.
          </p>
        </div>
        <div className="pv-orbit-row grid items-center gap-12 lg:grid-cols-2">
          <p className="pv-lede order-2 text-center lg:order-1 lg:text-right">
            People through the doors across past editions, alongside 250+ startups, 20+ speakers and 15+ investors.
          </p>
          <div className="order-1 flex justify-center lg:order-2">
            <Orbit>
              <CountTo to={8000} />
            </Orbit>
          </div>
        </div>
      </div>
    </section>
  );
}

const REEL = Array.from({ length: 30 }, (_, k) => k % 10);

function Odometer({ value, className = "" }: { value: string; className?: string }) {
  return (
    <span className={`nm-odo ${className}`} role="img" aria-label={value}>
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="nm-col" aria-hidden="true">
            <span className="nm-reel" data-digit={ch}>
              {REEL.map((d, k) => (
                <span key={k}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} className="nm-char" aria-hidden="true">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}

function rollReels(scope: Element, tl: gsap.core.Timeline, at: number, base = 1.9) {
  scope.querySelectorAll<HTMLElement>(".nm-odo").forEach((odo) => {
    const reels = Array.from(odo.querySelectorAll<HTMLElement>(".nm-reel"));
    reels.forEach((reel, j) => {
      const r = reels.length - 1 - j;
      const target = (r === 0 ? 20 : 10) + Number(reel.dataset.digit);
      tl.fromTo(reel, { yPercent: 0 }, { yPercent: -(target / REEL.length) * 100, duration: base + r * 0.22, ease: "power4.out" }, at);
    });
  });
}

const STATEMENT: { w: string; hl?: boolean }[] = [
  { w: "E-Cell," },
  { w: "IIT" },
  { w: "(BHU)" },
  { w: "builds" },
  { w: "the" },
  { w: "startup", hl: true },
  { w: "culture", hl: true },
  { w: "on" },
  { w: "campus" },
  { w: "and" },
  { w: "gives" },
  { w: "the" },
  { w: "next", hl: true },
  { w: "generation", hl: true },
  { w: "of", hl: true },
  { w: "founders", hl: true },
  { w: "the" },
  { w: "room" },
  { w: "to" },
  { w: "begin." },
];

const SMALL = [
  { value: "250+", label: "Startups" },
  { value: "20+", label: "Speakers" },
  { value: "15+", label: "Investors" },
];

export function Numbers() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reels = el.querySelectorAll<HTMLElement>(".nm-reel");
    if (prefersReduced()) {
      reels.forEach((reel) => {
        const odo = reel.closest(".nm-odo")!;
        const all = Array.from(odo.querySelectorAll<HTMLElement>(".nm-reel"));
        const r = all.length - 1 - all.indexOf(reel);
        reel.style.transform = `translateY(${-(((r === 0 ? 20 : 10) + Number(reel.dataset.digit)) / REEL.length) * 100}%)`;
      });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".nm-word",
        { opacity: 0.14 },
        { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ".nm-statement", start: "top 78%", end: "bottom 42%", scrub: 0.6 } },
      );
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".nm-stage", start: "top 58%", once: true } });
      tl.fromTo(".nm-horizon", { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "expo.out" }, 0)
        .fromTo(".nm-sun", { yPercent: 100, opacity: 0 }, { yPercent: 50, opacity: 1, duration: 2.6, ease: "power3.out" }, 0.1)
        .fromTo(".nm-label", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.5)
        .fromTo(".nm-small", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12 }, 0.9);
      rollReels(el.querySelector(".nm-rise")!, tl, 0.15, 2.1);
      el.querySelectorAll(".nm-small").forEach((s, k) => rollReels(s, tl, 1 + k * 0.12, 1.5));
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} aria-label="E-Cell and E-Summit in numbers" className="relative overflow-hidden bg-[#020407] py-24 lg:py-36">
      <p className="nm-statement mx-auto max-w-[66rem] px-5 text-center sm:px-8">
        {STATEMENT.map((t, i) => (
          <span key={i} className={`nm-word ${t.hl ? "nm-hl" : ""}`}>
            {t.w}{" "}
          </span>
        ))}
      </p>

      <div className="nm-stage mx-auto mt-24 max-w-[86rem] px-5 text-center sm:px-8 lg:mt-36">
        <div className="nm-rise relative overflow-hidden pt-[clamp(3rem,7vw,6rem)]">
          <span aria-hidden="true" className="nm-sun" />
          <p className="nm-big relative">
            <Odometer value="8,000+" />
          </p>
        </div>
        <span aria-hidden="true" className="nm-horizon" />
        <p className="nm-label">People through the doors across past editions</p>

        <ul className="mx-auto mt-16 grid max-w-[60rem] grid-cols-3 lg:mt-20">
          {SMALL.map((s) => (
            <li key={s.label} className="nm-small">
              <Odometer value={s.value} className="nm-mid" />
              <p className="nm-cap">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Card({ e }: { e: EventCard }) {
  return (
    <article className="pv-ev group">
      <div className="pv-ev-art">
        <span className="pv-ev-sun" aria-hidden="true" />
        <p className="pv-ev-mark" aria-hidden="true">
          {e.mark[0]}
          {e.mark[1] ? (
            <>
              <br />
              {e.mark[1]}
            </>
          ) : null}
        </p>
      </div>
      <div className="pv-ev-body">
        <h3 className="pv-ev-title">{e.title}</h3>
        <p className="pv-ev-desc">{e.description}</p>
        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <Link href={e.website} className="pv-ev-btn">
            Website
          </Link>
          <Link href={e.register} className="pv-ev-btn pv-ev-btn--solid">
            Register
          </Link>
        </div>
      </div>
    </article>
  );
}

export function Events() {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.from(".pv-title", { opacity: 0, y: 60, filter: "blur(10px)", duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 80%" } });
      gsap.utils.toArray<HTMLElement>(".pv-row").forEach((row) => {
        gsap.from(row.querySelectorAll(".pv-ev"), {
          opacity: 0,
          y: 70,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: row, start: "top 85%" },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);
  const rows = [EVENTS.slice(0, 4), EVENTS.slice(4, 8), EVENTS.slice(8, 12)];
  return (
    <section ref={ref} id="events" aria-label="Events" className="relative bg-[#020407] px-4 py-24 sm:px-8 lg:py-32">
      <SectionTitle>Events</SectionTitle>
      <div className="mx-auto mt-14 flex max-w-[86rem] flex-col gap-5">
        {rows.map((row, r) => (
          <div key={r} className="pv-row grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {row.map((e) => (
              <Card key={e.title} e={e} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function CenterHead({ id, title, accent }: { id: string; title: string; accent: string }) {
  return (
    <h2 id={id} data-rise className="pv-split-title relative z-[2] px-5 text-center">
      {title} <span className="whitespace-nowrap">{accent}</span>
    </h2>
  );
}

const ARC_SPEED = 62;

export function Speakers() {
  const people = [...SPEAKERS_A, ...SPEAKERS_B];
  const root = useRef<HTMLElement | null>(null);
  const stage = useRef<HTMLDivElement | null>(null);
  const rail = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const el = root.current;
    const st = stage.current;
    const path = rail.current;
    if (!el || !st || !path) return;
    const reduce = prefersReduced();
    const cards = Array.from(st.querySelectorAll<HTMLElement>(".sa-card"));
    const colors = cards.map((c) => c.querySelector<HTMLElement>(".sa-color"));
    const n = cards.length;

    let W = 0;
    let cardW = 0;
    let cardH = 0;
    let spacing = 300;
    let R = 2100;
    let y0 = 0;
    const S = { off: 0, deck: reduce ? 1 : 0 };
    const deal = cards.map(() => ({ d: reduce ? 1 : 0 }));

    const layout = () => {
      W = st.clientWidth;
      cardW = cards[0].offsetWidth;
      cardH = cards[0].offsetHeight;
      spacing = cardW * 1.1;
      R = W < 640 ? 820 : W < 1024 ? 1400 : 2000;
      y0 = cardH / 2 + 8;
      const r = R - cardH / 2 - 26;
      const cx = W / 2;
      const cy = y0 + R;
      const a = Math.asin(Math.min(0.98, (W / 2 + 40) / r));
      const x1 = cx - r * Math.sin(a);
      const y1 = cy - r * Math.cos(a);
      const x2 = cx + r * Math.sin(a);
      path.setAttribute("d", `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y1.toFixed(1)}`);
      st.style.setProperty("--rail-y", `${(y0 + cardH / 2 + 26).toFixed(1)}px`);
    };

    const smooth = (t: number) => t * t * (3 - 2 * t);
    const render = () => {
      const total = n * spacing;
      for (let i = 0; i < n; i++) {
        let s = i * spacing - S.off;
        s = ((s % total) + total) % total;
        if (s > total / 2) s -= total;
        const phi = s / R;
        const near = 1 - Math.min(1, Math.abs(s) / (W * 0.55));
        const ax = R * Math.sin(phi);
        const ay = R * (1 - Math.cos(phi));
        const as = 0.8 + 0.2 * smooth(near);
        const d = deal[i].d;
        const e = d < 1 ? 1 - Math.pow(1 - d, 3) : 1;
        const jit = ((i * 37) % 9) - 4;
        const x = (1 - e) * jit * 1.5 + e * ax;
        const y = (1 - e) * (30 + Math.abs(jit) * 2 + (1 - S.deck) * 70) + e * ay;
        const rot = (1 - e) * jit * 0.9 + e * ((phi * 180) / Math.PI);
        const sc = (1 - e) * 0.74 * (0.7 + 0.3 * S.deck) + e * as;
        const flip = (1 - e) * 180;
        const card = cards[i];
        const visible = Math.abs(ax) < W / 2 + cardW;
        card.style.visibility = (d < 1 ? S.deck > 0.001 : visible) ? "visible" : "hidden";
        card.style.zIndex = String(d < 1 ? 200 - i : 100 - Math.round(Math.abs(s) / 20));
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)}) rotateY(${flip.toFixed(1)}deg)`;
        const c = colors[i];
        if (c) c.style.opacity = (smooth(Math.max(0, (near - 0.35) / 0.65)) * e).toFixed(3);
      }
    };

    layout();
    const onStage = () => {
      const total = n * spacing;
      return cards
        .map((_, i) => {
          let s = i * spacing - S.off;
          s = ((s % total) + total) % total;
          if (s > total / 2) s -= total;
          return { i, s };
        })
        .filter((o) => Math.abs(R * Math.sin(o.s / R)) < W / 2 + cardW)
        .sort((a, b) => Math.abs(a.s) - Math.abs(b.s));
    };
    if (!reduce) {
      const dealt = new Set(onStage().map((o) => o.i));
      deal.forEach((o, i) => (o.d = dealt.has(i) ? 0 : 1));
    }
    render();

    let v = 0;
    let hold = false;
    let opened = reduce;
    let drag: { start: number; from: number; captured: boolean; id: number } | null = null;
    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const target = opened && !hold && !drag && !reduce ? ARC_SPEED : 0;
      v += (target - v) * (1 - Math.pow(0.03, dt));
      if (!drag) S.off += v * dt;
      render();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = reduce ? "0" : `${len}`;

    let opening: gsap.core.Timeline | null = null;
    const open = () => {
      if (opened || opening) return;
      const order = onStage();
      opening = gsap.timeline({
        onComplete: () => {
          opened = true;
        },
      });
      opening
        .to(path, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 0)
        .to(el.querySelector(".sa-now"), { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, 0.75)
        .to(S, { deck: 1, duration: 0.45, ease: "power2.out" }, 0.25);
      order.forEach((o, k) => opening!.to(deal[o.i], { d: 1, duration: 1.05, ease: "none" }, 0.85 + k * 0.09));
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          start();
          if (e.intersectionRatio > 0.3) open();
        } else stop();
      },
      { threshold: [0, 0.3, 0.6] },
    );
    io.observe(st);

    const enter = () => (hold = true);
    const leave = () => (hold = false);
    const down = (e: PointerEvent) => {
      if (e.button !== 0 || !opened) return;
      drag = { start: e.clientX, from: S.off, captured: false, id: e.pointerId };
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.start;
      if (!drag.captured && Math.abs(dx) > 6) {
        drag.captured = true;
        st.setPointerCapture(e.pointerId);
        st.classList.add("is-dragging");
      }
      if (drag.captured) {
        S.off = drag.from - dx;
        render();
      }
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.captured) {
        st.releasePointerCapture(e.pointerId);
        st.classList.remove("is-dragging");
      }
      drag = null;
      if (e.pointerType !== "mouse") hold = false;
    };
    st.addEventListener("pointerenter", enter);
    st.addEventListener("pointerleave", leave);
    st.addEventListener("pointerdown", down);
    st.addEventListener("pointermove", move);
    st.addEventListener("pointerup", up);
    st.addEventListener("pointercancel", up);
    const onResize = () => {
      layout();
      const l = path.getTotalLength();
      path.style.strokeDasharray = `${l}`;
      if (opened) path.style.strokeDashoffset = "0";
      render();
    };
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      io.disconnect();
      opening?.kill();
      window.removeEventListener("resize", onResize);
      st.removeEventListener("pointerenter", enter);
      st.removeEventListener("pointerleave", leave);
      st.removeEventListener("pointerdown", down);
      st.removeEventListener("pointermove", move);
      st.removeEventListener("pointerup", up);
      st.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <section ref={root} aria-labelledby="sp-h" className="relative overflow-hidden bg-[#020407] pb-16 pt-24 lg:pt-32">
      <CenterHead id="sp-h" title="Past" accent="speakers" />
      <div ref={stage} className="sa-stage mt-12 lg:mt-16" role="list" aria-label="Past speakers">
        <svg aria-hidden="true" className="sa-rail">
          <defs>
            <linearGradient id="sa-rail-g" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#F86531" stopOpacity="0" />
              <stop offset="0.5" stopColor="#F86531" stopOpacity="1" />
              <stop offset="1" stopColor="#F86531" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path ref={rail} fill="none" stroke="url(#sa-rail-g)" strokeWidth="1.5" />
        </svg>
        <span aria-hidden="true" className="sa-now" />
        <span aria-hidden="true" className="sa-light" />
        {people.map((p) => (
          <article key={p.name} className="sa-card" role="listitem">
            <div className="sa-face sa-front">
              <Image src={p.photo} alt="" fill draggable={false} sizes="(min-width: 1024px) 18rem, 13rem" className="object-cover object-top [filter:grayscale(1)_brightness(0.7)]" />
              <div className="sa-color absolute inset-0">
                <Image src={p.photo} alt={p.name} fill draggable={false} sizes="(min-width: 1024px) 18rem, 13rem" className="object-cover object-top" />
              </div>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[50%] bg-[linear-gradient(180deg,rgba(2,4,7,0)_0%,rgba(2,4,7,0.92)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="pv-person-name">{p.name}</h3>
                <p className="mt-1 text-[13.5px] leading-snug text-white/70">{p.role}</p>
              </div>
            </div>
            <div aria-hidden="true" className="sa-face sa-back">
              <Image src="/brand/mark.webp" alt="" width={480} height={504} className="h-auto w-[38%] opacity-90" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PlateRow({ list, reverse, seconds }: { list: typeof PARTNERS; reverse?: boolean; seconds: number }) {
  const items = [...list, ...list, ...list, ...list];
  return (
    <div className="pv-plate-row">
      <ul className={`pv-plate-track ${reverse ? "is-reverse" : ""}`} style={{ ["--dur" as string]: `${seconds}s` }}>
        {items.map((p, i) => {
          const ratio = p.w / p.h;
          return (
            <li key={p.name + i} className="pv-plate" aria-hidden={i >= list.length || undefined}>
              <Image src={p.logo} alt={i < list.length ? p.name : ""} width={p.w} height={p.h} className="pv-logo w-auto max-w-[70%]" style={{ height: ratio > 3.2 ? 24 : ratio > 1.7 ? 34 : 46 }} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Sponsors() {
  const ref = useReveal<HTMLElement>();
  usePauseOffscreen(ref);
  const third = Math.ceil(PARTNERS.length / 3);
  return (
    <section ref={ref} aria-labelledby="spn-h" className="relative overflow-hidden bg-[#020407] py-24 lg:py-32">
      <CenterHead id="spn-h" title="Past" accent="sponsors" />
      <div data-rise className="pv-wall-stage mt-10 lg:mt-14">
        <div className="pv-wall">
          <PlateRow list={PARTNERS.slice(0, third)} seconds={34} />
          <PlateRow list={PARTNERS.slice(third, third * 2)} seconds={40} reverse />
          <PlateRow list={PARTNERS.slice(third * 2)} seconds={30} />
          <span aria-hidden="true" className="pv-wall-sheen" />
        </div>
      </div>
    </section>
  );
}

function useColumns() {
  const [cols, setCols] = useState(6);
  useEffect(() => {
    const pick = () => setCols(window.innerWidth < 640 ? 2 : window.innerWidth < 1024 ? 3 : 6);
    pick();
    window.addEventListener("resize", pick);
    return () => window.removeEventListener("resize", pick);
  }, []);
  return cols;
}

export function Investors() {
  const ref = useReveal<HTMLElement>();
  usePauseOffscreen(ref);
  const cols = useColumns();
  const columns = Array.from({ length: cols }, (_, c) => INVESTORS.filter((_, i) => i % cols === c));

  const lean = (e: React.PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== "mouse" || prefersReduced()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${(px * 10).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--rx", `${(-py * 10).toFixed(2)}deg`);
  };
  const settle = (e: React.PointerEvent<HTMLLIElement>) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };

  const card = (p: (typeof INVESTORS)[number], dup: boolean) => (
    <li key={(dup ? "d-" : "") + p.name} className="inv-card" data-dup={dup || undefined} aria-hidden={dup || undefined} onPointerMove={lean} onPointerLeave={settle}>
      <div className="inv-frame">
        <Image src={p.photo} alt="" fill sizes="(min-width: 1024px) 15vw, (min-width: 640px) 31vw, 46vw" className="inv-photo object-cover object-top" />
        <span aria-hidden="true" className="inv-shade" />
        <div className="inv-cap">
          <h3 className="inv-name">{p.name}</h3>
          <p className="inv-role">{p.role}</p>
        </div>
      </div>
    </li>
  );

  return (
    <section ref={ref} aria-labelledby="inv-h" className="relative bg-[#020407] py-24 lg:py-32">
      <CenterHead id="inv-h" title="Investors at" accent="E-Summit" />
      <div data-rise className="inv-wall mx-auto mt-12 grid max-w-[86rem] gap-3 px-5 sm:gap-4 sm:px-8 lg:mt-16" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {columns.map((list, c) => (
          <div key={c} className="inv-col">
            <ul
              className={`inv-col-track ${c % 2 ? "inv-down" : "inv-up"}`}
              style={{ ["--dur" as string]: `${(list.length * 8.5 * (1 + ((c * 7) % 5) * 0.06)).toFixed(1)}s`, ["--delay" as string]: `-${(((c * 0.37) % 1) * list.length * 8.5).toFixed(1)}s` }}
            >
              {list.map((p) => card(p, false))}
              {list.map((p) => card(p, true))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const QUICK = [
  { href: "/events", text: "Events" },
  { href: "/speakers", text: "Speakers" },
  { href: "/itinerary", text: "Itinerary" },
  { href: "/partners", text: "Partners" },
  { href: "/startup-expo", text: "Startup Expo" },
  { href: "/milliondollarpitch", text: "Million Dollar Pitch" },
  { href: "/merch", text: "Merch" },
  { href: "https://www.ecelliitbhu.in/cd/", text: "Campus Ambassador" },
];

const SOCIAL = [
  { href: "https://www.linkedin.com/company/ecelliitbhu/", label: "LinkedIn", Icon: FaLinkedin },
  { href: "https://www.instagram.com/ecelliitbhu/", label: "Instagram", Icon: FaInstagram },
  { href: "https://x.com/ecelliitbhu", label: "X", Icon: FaXTwitter },
  { href: "https://www.youtube.com/c/ecelliitbhu", label: "YouTube", Icon: FaYoutube },
];

export function SunFooter() {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".f-sun", { yPercent: 70 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 20%", scrub: 1 } });
      gsap.from(".f-col", { opacity: 0, y: 40, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 60%" } });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <footer ref={ref} className="relative overflow-hidden bg-[#020407] text-white">
      <div aria-hidden="true" className="relative h-[22rem] overflow-hidden sm:h-[28rem]">
        <div className="f-sun pv-sun absolute left-1/2 top-[34%] h-[11rem] w-[11rem] -translate-x-1/2 rounded-full sm:h-[14rem] sm:w-[14rem]" />
        <div className="pv-footer-horizon absolute inset-x-[-25%] top-[62%] h-[160%] rounded-[50%]" />
      </div>
      <div className="relative mx-auto -mt-40 grid max-w-[80rem] gap-12 px-6 pb-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="f-col">
          <Image src="/brand/logo-main.webp" alt="IIT BHU’s E-Summit’27: Dawn of the Defiant" width={640} height={217} className="-ml-2 h-auto w-[15rem]" />
          <p className="mt-5 max-w-[22rem] text-[15px] leading-[1.6] text-white/75">
            E-Cell, IIT (BHU) Varanasi is a non-profit student body that builds the startup culture on campus.
          </p>
          <p className="pv-tagline mt-6">Dawn of the defiant</p>
        </div>
        <div className="f-col">
          <h3 className="pv-foot-head">Quick links</h3>
          <ul className="mt-4 space-y-2.5">
            {QUICK.map((q) => (
              <li key={q.href}>
                <Link href={q.href} className="pv-foot-link">
                  {q.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="f-col">
          <h3 className="pv-foot-head">Reach us</h3>
          <p className="mt-4 text-[16px] leading-[1.6] text-white/80">
            E-Cell, IIT (BHU)
            <br />
            Varanasi, Uttar Pradesh
            <br />
            India
          </p>
          <h3 className="pv-foot-head mt-8">Follow us</h3>
          <ul className="mt-4 flex gap-4">
            {SOCIAL.map(({ href, label, Icon }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={`E-Cell IIT BHU on ${label}`} className="text-white/85 transition-colors hover:text-[#F86531]">
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="f-col">
          <h3 className="pv-foot-head">Contact us</h3>
          <p className="mt-4 text-[14px] font-bold uppercase text-white/90">For queries</p>
          <Link href="/contact" className="pv-foot-link underline">
            Contact page
          </Link>
          <p className="mt-4 text-[14px] font-bold uppercase text-white/90">For sponsorship</p>
          <Link href="/partners" className="pv-foot-link underline">
            Partner with us
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-[13px] text-white/60">© 2027 E-Cell IIT (BHU). All rights reserved.</div>
    </footer>
  );
}
