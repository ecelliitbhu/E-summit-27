"use client";
import React, {
  FunctionComponent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Logo from "@/public/brand/esummit27-logo-1142.webp";
import { motion } from "framer-motion";
import Link from "next/link";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaArrowRight } from "react-icons/fa";

/**
 * Phoenix intro
 * -------------
 * 1. The supplied video plays over the entire viewport while the site is held
 *    underneath it.
 * 2. The provided poster crossfades over the final video frame, then matches
 *    the hero background underneath the intro layer.
 * 3. The full-screen poster fades away to reveal the page.
 *
 * `introPlayed` lives at module level: it resets on a full page reload (so the
 * intro plays again) but not on client-side navigation back to "/".
 */
let introPlayed = false;

// Keep waiting on slow connections instead of cutting into the video.
const START_TIMEOUT_MS = 15000;
const BACKGROUND_CROSSFADE_MS = 1500;
const POSTER_HOLD_MS = 0;
const OVERLAY_EXIT_MS = 2200;

const POSTER = "/images/phoenix-poster.jpg";
const FIRST_FRAME = "/images/phoenix-intro-first.jpg";

const mediaFit = "object-cover object-[72%_center] lg:object-center";

const Hero: FunctionComponent<{ children?: React.ReactNode }> = ({ children }) => {
  const [introStage, setIntroStage] = useState<"ready" | "playing" | "settling" | "revealing" | "complete">(
    () => (introPlayed ? "complete" : "ready"),
  );
  const [soundBlocked, setSoundBlocked] = useState(false);
  const startTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const finishIntro = useCallback((immediate = false) => {
    introPlayed = true;
    if (startTimer.current) clearTimeout(startTimer.current);
    setIntroStage(immediate ? "complete" : "settling");
  }, []);

  const startIntro = useCallback(() => {
    if (introPlayed || introStage !== "ready") return;
    setIntroStage("playing");
    startTimer.current = setTimeout(() => finishIntro(true), START_TIMEOUT_MS);

    // Both play requests happen directly in the button's trusted click handler,
    // which lets browsers start the video and sound without a second gesture.
    const video = videoRef.current;
    if (video) void video.play().catch(() => finishIntro(true));
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      void audio.play().then(() => setSoundBlocked(false)).catch(() => setSoundBlocked(true));
    }
  }, [finishIntro, introStage]);

  // Decide whether to play the intro at all
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (introPlayed || reduceMotion) {
      finishIntro(true);
      return;
    }
    return () => {
      if (startTimer.current) clearTimeout(startTimer.current);
      audioRef.current?.pause();
    };
  }, [finishIntro]);

  // Hold the completed poster before fading the full-screen layer away.
  useEffect(() => {
    if (introStage !== "settling") return;
    const timer = setTimeout(
      () => setIntroStage("revealing"),
      BACKGROUND_CROSSFADE_MS + POSTER_HOLD_MS,
    );
    return () => clearTimeout(timer);
  }, [introStage]);

  useEffect(() => {
    if (introStage !== "revealing") return;
    const timer = setTimeout(() => setIntroStage("complete"), OVERLAY_EXIT_MS);
    return () => clearTimeout(timer);
  }, [introStage]);

  useEffect(() => {
    if (introStage === "complete") return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [introStage]);

  // Keep global chrome tucked away with the intro, then let it enter with the
  // same reveal as the page beneath the full-screen video.
  useEffect(() => {
    document.body.dataset.phoenixIntroStage = introStage;
    return () => {
      delete document.body.dataset.phoenixIntroStage;
    };
  }, [introStage]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.34, delayChildren: 0.24 } },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 34,
      scale: 0.985,
      filter: "drop-shadow(0 0 18px rgba(248, 101, 49, 0.48))",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "drop-shadow(0 0 1px rgba(248, 101, 49, 0))",
      transition: { duration: 1.25, ease: "easeOut" },
    },
  };

  const buttonVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.9,
      filter: "drop-shadow(0 0 18px rgba(248, 101, 49, 0.52))",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "drop-shadow(0 0 1px rgba(248, 101, 49, 0))",
      transition: { duration: 1.25, ease: "easeOut" },
    },
  };

  const contentVisible = introStage === "revealing" || introStage === "complete";

  return (
    <>
      {introStage !== "complete" && (
        <div
          className={`fixed inset-0 z-[10000] overflow-hidden bg-[#0b1119] transition-opacity duration-[2200ms] ease-in-out ${
            introStage === "revealing" ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          {introStage !== "revealing" && (
            <video
              ref={videoRef}
              className={`absolute inset-0 h-full w-full ${mediaFit} saturate-[1.18] contrast-[1.06] transition-opacity duration-700 ${introStage === "playing" || introStage === "settling" ? "opacity-100" : "opacity-0"}`}
              poster={FIRST_FRAME}
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              onPlaying={() => {
                if (startTimer.current) clearTimeout(startTimer.current);
              }}
              onEnded={() => finishIntro()}
              onError={() => finishIntro(true)}
            >
              <source src="/videos/phoenix-intro.mp4" type="video/mp4" />
            </video>
          )}
          {introStage !== "ready" && (
            <Image
              src={POSTER}
              alt=""
              fill
              priority
              unoptimized
              sizes="100vw"
              className={`${mediaFit} saturate-[1.18] contrast-[1.06] transition-opacity duration-[1800ms] ease-in-out ${
                introStage === "playing" ? "opacity-0" : "opacity-100"
              }`}
            />
          )}
          {introStage === "ready" && (
            <div className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden bg-[#080d14]/75">
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[35%] opacity-75 blur-[75px]"
                style={{ background: "radial-gradient(ellipse at 30% 62%, rgba(112,119,129,.45) 0%, rgba(54,61,73,.27) 24%, transparent 58%), radial-gradient(ellipse at 76% 36%, rgba(85,93,106,.38) 0%, rgba(41,48,60,.2) 26%, transparent 60%)" }}
                animate={{ x: [-55, 40, -25], y: [18, -35, 18], scale: [1, 1.14, 1] }}
                transition={{ duration: 18, ease: "easeInOut", repeat: Infinity }}
              />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[30%] opacity-50 blur-[85px]"
                style={{ background: "radial-gradient(ellipse at 45% 73%, rgba(194,66,47,.36) 0%, rgba(111,53,54,.23) 24%, transparent 59%), radial-gradient(ellipse at 86% 75%, rgba(160,77,54,.24) 0%, transparent 42%)" }}
                animate={{ x: [38, -42, 38], y: [-22, 26, -22], scale: [1.05, .92, 1.05] }}
                transition={{ duration: 21, ease: "easeInOut", repeat: Infinity }}
              />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[20%] opacity-40 blur-[90px]"
                style={{ background: "radial-gradient(ellipse at 18% 88%, rgba(103,111,121,.3) 0%, transparent 42%), radial-gradient(ellipse at 67% 18%, rgba(79,87,99,.3) 0%, transparent 46%)" }}
                animate={{ x: [22, -28, 22], y: [15, -12, 15], scale: [.96, 1.08, .96] }}
                transition={{ duration: 24, ease: "easeInOut", repeat: Infinity }}
              />
              {Array.from({ length: 42 }, (_, i) => {
                const ember = i % 4 !== 1;
                const size = i % 7 === 0 ? "h-[5px] w-[5px]" : i % 3 === 0 ? "h-[3px] w-[3px]" : "h-[2px] w-[2px]";
                const drift = (i % 2 ? 1 : -1) * (20 + (i % 6) * 12);
                return (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  className={`pointer-events-none absolute rounded-full ${size} ${ember ? "bg-orange-300 shadow-[0_0_13px_3px_rgba(255,107,44,.42)]" : "bg-slate-200/65 shadow-[0_0_8px_2px_rgba(205,214,225,.16)]"}`}
                  style={{ left: `${4 + ((i * 37) % 92)}%`, bottom: `${-8 + ((i * 19) % 46)}%` }}
                  animate={{ y: ["0vh", `${-78 - (i % 4) * 9}vh`], x: [0, drift * 0.45, drift], opacity: [0, ember ? 0.95 : 0.62, 0], scale: [0.7, i % 7 === 0 ? 1.35 : 1, 0.45] }}
                  transition={{ duration: 7 + (i % 6), delay: (i * 0.31) % 8, repeat: Infinity, ease: "linear" }}
                />
                );
              })}
              <div className="relative z-10 flex flex-col items-center px-6 text-center">
                <p className="mb-7 text-[11px] font-semibold uppercase tracking-[0.42em] text-orange-100/75 sm:text-xs">E-Cell, IIT (BHU) presents</p>
                <motion.button
                  type="button"
                  onClick={startIntro}
                  whileHover={{ scale: 1.045, boxShadow: "0 0 55px rgba(244,88,45,.42)" }}
                  whileTap={{ scale: 0.97 }}
                  className="group rounded-full border border-orange-300/60 bg-gradient-to-r from-[#f15a32] via-[#c82f3b] to-[#263b53] px-10 py-4 text-base font-bold tracking-wide text-white shadow-[0_0_32px_rgba(221,65,48,.24)] backdrop-blur-md transition-shadow sm:px-14 sm:py-5 sm:text-lg"
                >
                  Begin the experience
                  <span className="ml-3 text-orange-100 transition-transform group-hover:translate-x-1">↗</span>
                </motion.button>
                {soundBlocked && <span className="sr-only">Sound could not be started</span>}
              </div>
            </div>
          )}
        </div>
      )}
      <audio
        ref={audioRef}
        src="/audio/phoenix-intro-sfx.wav"
        preload="auto"
        aria-hidden="true"
      />

      <ToastContainer />

      <div className="pv-hero-track">
        <section aria-labelledby="h-title" className="pv-hero sticky top-0 h-[100svh] overflow-hidden bg-[#020407]">
          <h1 id="h-title" className="sr-only">E-Summit’27: Dawn of the Defiant</h1>
          <div className="h-top absolute inset-x-0 bottom-0 -top-8 md:-top-12 lg:-top-16 flex items-center">
            {/* ---------- Background media ---------- */}
            <div className="h-scene absolute inset-0 z-0">
            {/* The same full-resolution poster is revealed beneath the intro layer. */}
            <Image
              src={POSTER}
              alt=""
              fill
              priority
              unoptimized
              sizes="100vw"
              aria-hidden="true"
              className={`${mediaFit} saturate-[1.18] contrast-[1.06] transition-opacity duration-1000 ease-in-out ${
                introStage === "playing" ? "opacity-0" : "opacity-100"
              }`}
            />

            {/* Readability overlay: fades in together with the content */}
              <div className="absolute inset-0 bg-black/20 lg:bg-gradient-to-r lg:from-black/35 lg:via-black/10 lg:to-transparent" />
            </div>

            {contentVisible && (
              <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
                {[
                  { left: "12%", top: "72%", drift: -18, delay: 0 },
                  { left: "24%", top: "82%", drift: 14, delay: 0.12 },
                  { left: "36%", top: "66%", drift: -12, delay: 0.24 },
                  { left: "51%", top: "78%", drift: 16, delay: 0.08 },
                  { left: "68%", top: "68%", drift: -14, delay: 0.2 },
                  { left: "84%", top: "81%", drift: 12, delay: 0.32 },
                ].map((ember, index) => (
                  <motion.span
                    key={index}
                    className="absolute h-1 w-1 rounded-full bg-[#ffd29c] shadow-[0_0_12px_2px_rgba(248,101,49,0.72)]"
                    style={{ left: ember.left, top: ember.top }}
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.35 }}
                    animate={{
                      opacity: [0, 0.85, 0],
                      x: ember.drift,
                      y: -92,
                      scale: [0.35, 1, 0.2],
                    }}
                    transition={{ duration: 1.8, delay: ember.delay, ease: "easeOut" }}
                  />
                ))}
              </div>
            )}

          {/* ---------- Content ---------- */}
          <div className="h-lockup relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-16">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={contentVisible ? "visible" : "hidden"}
              className="flex flex-col items-center text-center gap-2 max-w-3xl mx-auto"
            >
              {/* Gradient Heading */}
              <motion.h2
                variants={itemVariants}
                className="text-sm md:text-base font-mono tracking-[0.34em] uppercase"
                style={{
                  background: "linear-gradient(90deg, #F86531, #FFB27A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                E-Cell, IIT (BHU) presents
              </motion.h2>

              {/* Logo with Glow Effect */}
              <motion.div variants={itemVariants} className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#F86531] to-[#C42F35] rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000" />
                <Image
                  unoptimized
                  src={Logo}
                  width={1142}
                  height={434}
                  alt="E-Summit'27 Logo"
                  className="h-logo relative z-10 h-auto w-[min(82vw,44rem)] drop-shadow-2xl transition-transform duration-500 hover:scale-105"
                />
              </motion.div>

              {/* Summit date and venue */}
              <motion.p
                variants={itemVariants}
                className="mt-5 text-gray-100/90 text-sm sm:text-base md:text-lg tracking-[0.22em] uppercase"
              >
                March 2027 · IIT (BHU) Varanasi
              </motion.p>

              {/* Buttons */}
              <div className="mt-7 flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
                {/* E-Summit Button */}
                <motion.div
                  variants={buttonVariants}
                  className="w-full sm:w-auto relative"
                >
                  <Link href="/payment?type=esummit">
                    <button
                      className="
                        group w-full sm:w-auto min-w-[150px]
                        bg-black/25 backdrop-blur-sm border border-[#F86531]
                        text-white px-7 py-3.5 rounded-lg flex items-center justify-center gap-4 font-bold tracking-[0.14em] uppercase
                        transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(248,101,49,0.6)]
                        relative overflow-hidden
                      "
                    >
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                      <span className="relative z-10 text-sm md:text-base pointer-events-none">
                        Buy pass
                      </span>
                      <div className="relative z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                        <FaArrowRight className="text-[#F86531] text-sm" />
                      </div>
                    </button>
                  </Link>
                </motion.div>

                {/* Startup Expo Button */}
                <motion.div
                  variants={buttonVariants}
                  className="w-full sm:w-auto relative"
                >
                  <Link href="/payment?type=StartupExpo">
                    <button
                      className="
                        group w-full sm:w-auto min-w-[205px]
                        bg-black/25 backdrop-blur-sm border border-[#F86531]
                        text-white px-7 py-3.5 rounded-lg flex items-center justify-center gap-4 font-bold tracking-[0.14em] uppercase
                        transition-all duration-300 hover:scale-105 hover:bg-[#C42F35]/20 hover:shadow-[0_0_30px_rgba(196,47,53,0.4)]
                        relative
                      "
                    >
                      <span className="relative z-10 text-sm md:text-base pointer-events-none text-white">
                        Book expo stall
                      </span>
                      <div className="relative z-10 w-8 h-8 bg-[#C42F35] group-hover:bg-white rounded-full flex items-center justify-center transition-colors">
                        <FaArrowRight className="text-white group-hover:text-[#C42F35] text-sm transition-colors" />
                      </div>
                    </button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
          </div>
          {children}
        </section>
      </div>
    </>
  );
};

export default Hero;
