"use client";

import { useState } from "react";
import CompareSlider from "@/components/CompareSlider";

interface BeforeAfterItem {
  id: string;
  title: string;
  room: string;
  before3d: string;
  afterReal: string;
  beforeLabel?: string;
  afterLabel?: string;
  description: string;
}

const comparisons: BeforeAfterItem[] = [
  {
    id: "comp-tv-unit-3d",
    title: "Living room TV unit and fluted wall panel",
    room: "TV unit, render vs built",
    before3d: "/images/before-after/tv-unit-3d.jpg",
    afterReal: "/images/before-after/tv-unit-after.jpg",
    beforeLabel: "3D render",
    afterLabel: "Completed site",
    description: "The photorealistic render we presented, next to the living room as it was built.",
  },
  {
    id: "comp-tv-unit-site",
    title: "Living room TV unit carpentry and finishing",
    room: "TV unit, carpentry vs finished",
    before3d: "/images/before-after/tv-unit-before.jpg",
    afterReal: "/images/before-after/tv-unit-after.jpg",
    beforeLabel: "On-site carpentry",
    afterLabel: "Finished room",
    description: "Raw on-site woodwork and wall panelling, next to the finished living room.",
  },
  {
    id: "comp-bedroom-1",
    title: "Master suite headboard and cove lights",
    room: "Master Bedroom",
    before3d: "/images/projects/master-bedroom-01.jpg",
    afterReal: "/images/eklavya/image-15-1.jpg",
    beforeLabel: "3D render",
    afterLabel: "Completed site",
    description: "Flawless execution of acoustic fabric panels, warm LED cove lighting, and luxury veneer wardrobes.",
  },
];

export default function BeforeAfterSlider() {
  const [activeItem, setActiveItem] = useState(comparisons[0]);

  return (
    <section className="bg-cream px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex max-w-2xl flex-col items-start gap-3 text-left">
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
            What we render is what we build
          </h2>
          <p className="text-base leading-relaxed text-ink/75">
            Drag the line across each pair to compare the 3D render with the
            finished site.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-ink/15 pb-3" role="group" aria-label="Choose a comparison">
          {comparisons.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={activeItem.id === item.id}
              onClick={() => setActiveItem(item)}
              className={`text-sm transition-colors ${
                activeItem.id === item.id ? "text-gold-dark underline decoration-gold underline-offset-8" : "text-ink/60 hover:text-ink"
              }`}
            >
              {item.room}
            </button>
          ))}
        </div>

        <figure className="mt-8">
          <CompareSlider
            key={activeItem.id}
            render={activeItem.before3d}
            real={activeItem.afterReal}
            renderLabel={activeItem.beforeLabel}
            realLabel={activeItem.afterLabel}
            renderAlt={`${activeItem.title}, ${activeItem.beforeLabel ?? "3D render"}`}
            realAlt={`${activeItem.title}, ${activeItem.afterLabel ?? "completed site"}`}
            className="aspect-[16/10] min-h-[320px] w-full"
          />
          <figcaption className="mt-4 border-t border-gold/60 pt-4">
            <h3 className="font-serif text-xl text-ink">{activeItem.title}</h3>
            <p className="mt-1 text-sm text-ink/70">{activeItem.description}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
