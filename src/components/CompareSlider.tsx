"use client";

import { useRef, useState } from "react";
import Image from "next/image";

interface CompareSliderProps {
  render: string;
  real: string;
  renderLabel?: string;
  realLabel?: string;
  renderAlt: string;
  realAlt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Drag (or use arrow keys) to move a brass divider between a 3D render and
 * the finished site photo. The render sits on the left, reality on the right.
 */
export default function CompareSlider({
  render,
  real,
  renderLabel = "3D render",
  realLabel = "Completed site",
  renderAlt,
  realAlt,
  sizes = "100vw",
  priority = false,
  className = "",
}: CompareSliderProps) {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const moveTo = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - step));
    else if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + step));
    else if (e.key === "Home") setPosition(0);
    else if (e.key === "End") setPosition(100);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={ref}
      className={`relative select-none touch-none cursor-ew-resize overflow-hidden bg-glass ${className}`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
        moveTo(e.clientX);
      }}
      onPointerMove={(e) => dragging && moveTo(e.clientX)}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      <Image src={real} alt={realAlt} fill sizes={sizes} priority={priority} className="object-cover" />

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image src={render} alt={renderAlt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 bg-cream-light/90 px-2.5 py-1 text-xs text-ink">
        {renderLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 bg-cream-light/90 px-2.5 py-1 text-xs text-ink">
        {realLabel}
      </span>

      <div
        role="slider"
        tabIndex={0}
        aria-label={`Compare ${renderLabel.toLowerCase()} with ${realLabel.toLowerCase()}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% ${renderLabel.toLowerCase()}`}
        onKeyDown={onKeyDown}
        className="group absolute inset-y-0 z-10 -ml-5 flex w-10 justify-center outline-none"
        style={{ left: `${position}%` }}
      >
        <span className="h-full w-0.5 bg-gold" />
        <span className="absolute top-1/2 h-10 w-10 -translate-y-1/2 rounded-full border-2 border-gold bg-cream-light group-focus-visible:ring-4 group-focus-visible:ring-gold/40">
          <span className="absolute inset-0 m-auto h-3 w-0.5 bg-gold" />
        </span>
      </div>
    </div>
  );
}
