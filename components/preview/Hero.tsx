const ABOUT =
  "E-Summit’27: Dawn of the Defiant is the annual startup summit of IIT (BHU) Varanasi, organised by E-Cell. For three days, founders pitch to investors, startups demo their products on the expo floor and students compete across ten competitions. Join us in March 2027, as the defiant rise again.";

export default function SummitStory() {
  return (
    <>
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
          <source type="image/avif" data-srcset="/brand/phoenix/phoenix-820.avif 820w, /brand/phoenix/phoenix-1536.avif 1536w" sizes="(min-width: 1024px) 31rem, 80vw" />
          <img
            data-src="/brand/phoenix/phoenix-1536.webp"
            data-srcset="/brand/phoenix/phoenix-820.webp 820w, /brand/phoenix/phoenix-1536.webp 1536w"
            sizes="(min-width: 1024px) 31rem, 80vw"
            width={1536}
            height={1024}
            alt=""
            decoding="async"
            className="h-auto w-full"
          />
        </picture>
      </div>
      <div className="h-stage pointer-events-none absolute inset-0 z-10 flex flex-col items-center px-5 pt-[10vh] text-center">
        <canvas aria-hidden="true" className="h-canvas absolute inset-0 h-full w-full opacity-0" />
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
    </>
  );
}
