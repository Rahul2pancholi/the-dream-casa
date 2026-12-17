"use client";

import Link from "next/link";
import CompareSlider from "@/components/CompareSlider";

interface HeroProps {
  onOpenInquiryModal?: () => void;
}

export default function Hero({ onOpenInquiryModal }: HeroProps) {
  return (
    <section className="bg-cream px-6 pb-16 pt-10 sm:px-10 lg:px-16 lg:pb-20 lg:pt-14">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-5 lg:pb-10">
          <h1 className="font-serif text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            Interiors, designed with intent.
          </h1>

          <p className="max-w-[46ch] text-base leading-relaxed text-ink/75">
            You see every room as a photorealistic 3D render before work
            begins, and we build it to match. A founder-led studio in Indore
            and Ahmedabad, from first sketch to handover.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {onOpenInquiryModal ? (
              <button
                type="button"
                onClick={onOpenInquiryModal}
                className="bg-ink px-6 py-3.5 text-sm text-cream-light transition-colors hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Book a design consultation
              </button>
            ) : (
              <Link
                href="/contact"
                className="bg-ink px-6 py-3.5 text-sm text-cream-light transition-colors hover:bg-primary-light"
              >
                Book a design consultation
              </Link>
            )}
            <Link
              href="/projects"
              className="border border-ink/30 px-6 py-3.5 text-sm text-ink transition-colors hover:border-gold hover:text-gold-dark"
            >
              See our projects
            </Link>
          </div>
        </div>

        <figure className="lg:col-span-7">
          <CompareSlider
            render="/images/before-after/tv-unit-3d.jpg"
            real="/images/before-after/tv-unit-after.jpg"
            renderAlt="3D render of a living room TV unit with fluted wall panel"
            realAlt="The same living room TV unit as built by The Dream Casa"
            sizes="(min-width: 1024px) 58vw, 100vw"
            priority
            className="aspect-[4/3] w-full sm:aspect-[16/11]"
          />
          <figcaption className="mt-3 flex flex-wrap justify-between gap-2 border-t border-gold/60 pt-3 text-sm text-ink/70">
            <span>Living room TV unit and fluted wall panel</span>
            <span>Drag the line to compare render and reality</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
