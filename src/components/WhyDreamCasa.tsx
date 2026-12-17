import Image from "next/image";

const steps = [
  {
    title: "3D renders first",
    subtitle: "See it before it is built",
    desc: "Visualize your entire home in 3D photorealistic detail before any physical work begins.",
    sketch: "/images/sketches/sketch-01-living-room.png",
  },
  {
    title: "Transparent costing",
    subtitle: "Fixed, itemised BOQ",
    desc: "One comprehensive, itemized Bill of Quantities upfront with fixed material rates. Zero surprise bills.",
    sketch: "/images/sketches/sketch-02-blueprint.png",
  },
  {
    title: "One project lead",
    subtitle: "One person accountable",
    desc: "A single accountable project lead coordinates civil work, carpentry, electrical and final finishing.",
    sketch: "/images/sketches/sketch-03-team.png",
  },
  {
    title: "Supervised handover",
    subtitle: "Cleaned and inspected",
    desc: "Regular site updates, multi-tier quality checks, and a deep-cleaned home ready for immediate living.",
    sketch: "/images/sketches/sketch-04-furniture.png",
  },
];

export default function WhyDreamCasa() {
  return (
    <section className="relative bg-cream-light py-16 sm:py-20 px-6 sm:px-10 lg:px-16 text-ink border-y border-ink/10 overflow-hidden">
      <div className="relative mx-auto max-w-7xl">
        <div className="flex max-w-3xl flex-col items-start gap-3">
          <h2 className="font-serif text-3xl font-normal leading-tight text-ink sm:text-4xl lg:text-5xl">
            Four commitments on every project
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-ink/75">
            What you can hold us to, from the first render to the day you move in.
          </p>
        </div>

        <div className="relative mt-8 sm:mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-ink/10 border-t border-gold/60 pt-6">
            {steps.map(({ title, subtitle, desc, sketch }) => (
              <div
                key={title}
                className="flex flex-col justify-between px-0 py-5 md:px-5 lg:py-2 md:first:pl-0"
              >
                {/* Text Content */}
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-normal text-ink">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm text-gold-dark">
                    {subtitle}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70 max-w-xs">
                    {desc}
                  </p>
                </div>

                {/* Architectural Line-Art Sketch Image at Bottom */}
                <div className="relative mt-6 h-36 sm:h-44 w-full overflow-hidden">
                  <Image
                    src={sketch}
                    alt={title}
                    fill
                    className="object-contain object-bottom-left opacity-95"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
