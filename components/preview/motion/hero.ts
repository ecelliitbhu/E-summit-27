import gsap from "gsap";
import { afterLoad } from "@/lib/idle";
import { buildDots, type Dots } from "./dots";

export function hero(track: HTMLElement, reduce: boolean) {
  if (reduce) return () => {};
  track.classList.add("is-live");
  const stage = track.querySelector<HTMLElement>(".h-stage");
  const canvas = track.querySelector<HTMLCanvasElement>(".h-canvas");
  const bird = track.querySelector<HTMLElement>(".h-bird");
  let dots: Dots | null = null;
  let building = false;
  let alive = true;
  const progress = { p: 0 };

  const build = async () => {
    if (!stage || !canvas) return;
    building = true;
    await document.fonts.ready;
    if (!alive) return;
    dots = buildDots(stage, canvas);
    if (progress.p > 0) dots?.draw(progress.p);
    building = false;
  };
  const loadBird = () => {
    bird?.querySelectorAll<HTMLElement>("[data-srcset]").forEach((el) => {
      el.setAttribute("srcset", el.dataset.srcset || "");
      el.removeAttribute("data-srcset");
      if (el.dataset.src) el.setAttribute("src", el.dataset.src);
    });
  };
  let cancelBuild = () => {};
  const prepare = () => {
    loadBird();
    if (!dots && !building) cancelBuild = afterLoad(build, 300);
  };

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      scrollTrigger: {
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          if (self.progress > 0.01) prepare();
        },
      },
    });
    tl.fromTo(".h-lockup", { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)" }, { autoAlpha: 0, y: -80, scale: 0.9, filter: "blur(8px)", duration: 1, immediateRender: false }, 0.15)
      .fromTo(".h-scene", { scale: 1, opacity: 1, transformOrigin: "52% 34%" }, { scale: 1.3, opacity: 0.18, duration: 1.8, immediateRender: false }, 0.15)
      .fromTo(".h-s1", { opacity: 0, y: 80, scale: 0.94, filter: "blur(10px)" }, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1.15 }, 0.75)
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
  }, track);

  let timer = 0;
  let width = window.innerWidth;
  const onResize = () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => dots && build(), 250);
  };
  window.addEventListener("resize", onResize);
  return () => {
    alive = false;
    cancelBuild();
    window.clearTimeout(timer);
    window.removeEventListener("resize", onResize);
    ctx.kill();
  };
}
