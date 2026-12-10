"use client";

import { useEffect, useRef } from "react";

type Mode = "human" | "robot" | "wire";

function Drawing({ mode }: { mode: Mode }) {
  const wire = mode === "wire";
  const human = mode === "human";
  const bg = human ? "#2a211a" : wire ? "#243126" : "#2a211a";
  const stroke = human ? "none" : "#a8c96f";
  const fill = (h: string, r: string) => (wire ? "none" : human ? h : r);

  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" style={{ background: bg }} aria-hidden="true">
      <g className="follow-body" stroke={stroke} strokeWidth="2">
        <path d="M70 400c8-70 55-96 100-102h60c45 6 92 32 100 102z" fill={fill("#846e59", "#3c4730")} />
        <path d="M174 252h52v58c-14 16-38 16-52 0z" fill={fill("#8a5640", "#6f68a8")} />
      </g>
      <g className="follow-head" stroke={stroke} strokeWidth="2">
        <ellipse cx="200" cy="165" rx="104" ry="112" fill={fill("#241410", "#100a24")} />
        <ellipse cx="200" cy="182" rx="74" ry="94" fill={fill("#a86b4f", "#bdb7e0")} />
        <path d="M126 165c2-55 34-82 74-82s72 27 74 82c-30-8-56-26-70-48-14 26-44 44-78 48z" fill={fill("#241410", "#3b2a70")} />
        <g className="follow-face">
          {human ? (
            <>
              <path d="M153 160q18-9 34 0M213 160q16-9 34 0" stroke="#241410" strokeWidth="4" fill="none" strokeLinecap="round" />
              <ellipse cx="170" cy="177" rx="11" ry="6" fill="#f6ede8" />
              <ellipse cx="230" cy="177" rx="11" ry="6" fill="#f6ede8" />
              <circle cx="170" cy="177" r="5" fill="#241410" />
              <circle cx="230" cy="177" r="5" fill="#241410" />
              <path d="M200 186l-8 30q8 6 16 0" stroke="#7b4532" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M178 237q22-8 44 0q-22 18-44 0z" fill="#7e2f3f" />
            </>
          ) : (
            <>
              <path d="M200 118v30M136 198h26l14 22v36M264 198h-26l-14 22v36M184 258h32" stroke={wire ? "#a8c96f" : "#846e59"} fill="none" />
              <rect x="152" y="168" width="36" height="17" rx="8" fill={wire ? "none" : "#1b1410"} />
              <rect x="212" y="168" width="36" height="17" rx="8" fill={wire ? "none" : "#1b1410"} />
              <circle cx="170" cy="176" r="5" fill="#a8c96f" />
              <circle cx="230" cy="176" r="5" fill="#a8c96f" />
              <path d="M200 186l-8 30h16" stroke={wire ? "#a8c96f" : "#846e59"} fill="none" />
              <path d="M178 237q22-8 44 0q-22 18-44 0z" fill={wire ? "none" : "#5b4a9c"} />
            </>
          )}
        </g>
      </g>
    </svg>
  );
}

function Photo({ src, filter }: { src: string; filter?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" className="tilt absolute inset-0 h-full w-full object-cover" style={{ filter, objectPosition: "center 18%" }} />
  );
}

function RobotOverlay() {
  return (
    <svg viewBox="0 0 400 400" className="robot-overlay absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="visor" x1="0" x2="1">
          <stop offset="0" stopColor="#a8c96f" stopOpacity="0.05" />
          <stop offset="0.5" stopColor="#a8c96f" stopOpacity="0.7" />
          <stop offset="1" stopColor="#9b7653" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <path d="M105 145h28M105 145v28M295 145h-28M295 145v28M105 270h28M105 270v-28M295 270h-28M295 270v-28" fill="none" stroke="#a8c96f" strokeWidth="2" />
      <path d="M126 176q74-28 148 0v46q-74 28-148 0z" fill="url(#visor)" stroke="#a8c96f" strokeWidth="1.5" />
      <path d="M145 190h40M215 190h40M152 211h25M223 211h25" stroke="#a8c96f" strokeWidth="3" strokeLinecap="round" />
      <path d="M200 119v19M200 238v25M136 245h24M240 245h24" stroke="#a8c96f" strokeWidth="1.5" opacity="0.9" />
      <circle cx="200" cy="119" r="4" fill="#a8c96f" />
      <text x="116" y="132" fill="#a8c96f" fontSize="8" fontFamily="monospace" letterSpacing="1">NEURAL LINK</text>
      <text x="236" y="284" fill="#a8c96f" fontSize="8" fontFamily="monospace" letterSpacing="1">98.4%</text>
    </svg>
  );
}

export default function MorphPortrait({ hasPhoto, hasRobot }: { hasPhoto: boolean; hasRobot: boolean }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));

    // listen on the whole window so the face follows the pointer anywhere
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      el.style.setProperty("--x", `${(x / r.width) * 100}%`);
      el.style.setProperty("--y", `${(y / r.height) * 100}%`);
      el.style.setProperty("--r", inside ? "34%" : "0%");
      if (reduced) return;
      el.style.setProperty("--dx", String(clamp((x - r.width / 2) / (window.innerWidth / 2))));
      el.style.setProperty("--dy", String(clamp((y - r.height / 2) / (window.innerHeight / 2))));
    };

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const robotFilter = "sepia(0.35) hue-rotate(45deg) saturate(0.9) contrast(1.1)";
  const lensFilter = "grayscale(0.8) sepia(0.6) hue-rotate(35deg) saturate(1.4) contrast(1.05)";

  return (
    <div className="portrait-shell relative mx-auto aspect-[3/4] w-full max-w-sm">
      <div className="spin-slow absolute inset-0 rounded-[2rem] border border-dashed border-violet" />
      <div
        ref={box}
        role="img"
        aria-label="Portrait that transforms into a robot"
        className="absolute inset-5 overflow-hidden rounded-[1.5rem] border border-cyan/40 bg-panel shadow-[0_20px_80px_rgba(168,201,111,0.14)]"
      >
        {hasPhoto ? <Photo src="/me.png" /> : <Drawing mode="human" />}

        <div className="auto-scan absolute inset-0 bg-panel">
          {hasPhoto ? (
            <Photo src={hasRobot ? "/me-robot.png" : "/me.png"} filter={hasRobot ? undefined : robotFilter} />
          ) : (
            <Drawing mode="robot" />
          )}
          <RobotOverlay />
        </div>

        <div className="lens absolute inset-0 bg-panel">
          {hasPhoto ? <Photo src="/me.png" filter={lensFilter} /> : <Drawing mode="wire" />}
        </div>

        <div className="scan-line absolute left-0 h-[3px] w-full bg-cyan" />
      </div>
      <span className="drift absolute bottom-14 left-0 rounded-lg border border-violet bg-night/90 px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">Front end</span>
      <span className="drift absolute right-0 top-[72px] rounded-lg border border-violet bg-night/90 px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan [animation-delay:-3s]">Back end</span>
    </div>
  );
}
