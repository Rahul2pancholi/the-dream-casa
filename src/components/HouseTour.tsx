"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

// Add more entries here as additional clips are generated — each gets an
// equal share of the scroll range, played back in order.
const CLIPS = [
  {
    src: "/videos/clip-0-establishing.mp4",
    label: "The Dream Casa",
    caption: "Every home tells a story before you even step inside.",
  },
  {
    src: "/videos/clip-1-exterior-entry.mp4",
    label: "A Considered Arrival",
    caption: "Natural materials, quiet confidence, no wasted gestures.",
  },
  {
    src: "/videos/clip-2-kitchen.mp4",
    label: "Built Around How You Live",
    caption: "Custom cabinetry and natural stone, laid out for real cooking, real gathering.",
  },
  {
    src: "/videos/clip-3-bedroom.mp4",
    label: "The Primary Suite",
    caption: "A quiet retreat — soft light, considered textures, nothing extraneous.",
  },
  {
    src: "/videos/clip-4-bathroom.mp4",
    label: "Down to the Last Detail",
    caption: "Marble, brass, and light working together — the small things are never small.",
  },
];

export default function HouseTour() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeClip, setActiveClip] = useState(0);
  const [durations, setDurations] = useState<number[]>(() => CLIPS.map(() => 0));

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Mounting all clips' <video> elements at once exhausts the browser's
  // concurrent media-decoder budget (they can get stuck at readyState 0
  // forever). Only the active clip and the next one (for preloading a
  // smooth transition) are ever mounted.
  const renderIndices = Array.from(
    new Set([activeClip, Math.min(activeClip + 1, CLIPS.length - 1)])
  );

  const registerVideoRef = (i: number) => (el: HTMLVideoElement | null) => {
    videoRefs.current[i] = el;
    if (!el) return;
    const onLoaded = () => {
      el.pause();
      setDurations((prev) => {
        if (prev[i] === el.duration) return prev;
        const next = [...prev];
        next[i] = el.duration || 0;
        return next;
      });
    };
    el.addEventListener("loadedmetadata", onLoaded);
    el.load();
  };

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const clamped = Math.min(Math.max(p, 0), 0.9999);
    const clipCount = CLIPS.length;
    const raw = clamped * clipCount;
    const idx = Math.min(Math.floor(raw), clipCount - 1);
    const localT = raw - idx;

    setActiveClip(idx);

    const video = videoRefs.current[idx];
    const duration = durations[idx];
    if (video && duration) {
      video.currentTime = localT * duration;
    }
  });

  const clip = CLIPS[activeClip];

  return (
    <section
      ref={sectionRef}
      className="relative bg-charcoal"
      style={{ height: `${CLIPS.length * 150}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {renderIndices.map((i) => (
          <video
            key={CLIPS[i].src}
            ref={registerVideoRef(i)}
            src={CLIPS[i].src}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
            style={{ opacity: i === activeClip ? 1 : 0 }}
          />
        ))}

        {/* Vignette — just enough at the bottom edge for text to read, video stays visible */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-charcoal/95 via-charcoal/40 to-transparent" />

        {/* Copy overlay */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end pb-12 sm:pb-16 px-6">
          <motion.div
            key={`eyebrow-${activeClip}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-3"
          >
            <span className="w-6 h-px bg-gold/70" />
            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-gold drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
              {String(activeClip + 1).padStart(2, "0")} / {String(CLIPS.length).padStart(2, "0")}
            </span>
            <span className="w-6 h-px bg-gold/70" />
          </motion.div>
          <motion.h2
            key={`title-${activeClip}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
            className="font-serif text-white text-3xl sm:text-5xl md:text-6xl text-center mb-3 drop-shadow-[0_2px_16px_rgba(0,0,0,0.7)]"
          >
            {clip.label}
          </motion.h2>
          <motion.p
            key={`caption-${activeClip}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-sans text-cream-light/90 text-sm sm:text-base tracking-[0.02em] text-center max-w-md leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]"
          >
            {clip.caption}
          </motion.p>
        </div>

        {/* Scroll progress — stage dots + fill bar */}
        <div className="absolute top-0 left-0 right-0 z-10">
          <div className="h-[3px] bg-white/10">
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="h-full bg-gradient-to-r from-gold to-gold-light origin-left"
            />
          </div>
          <div className="flex justify-center gap-2 pt-4">
            {CLIPS.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === activeClip ? "w-6 bg-gold" : "w-1.5 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
