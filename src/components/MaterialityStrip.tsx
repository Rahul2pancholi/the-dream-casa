import Image from "next/image";

// Close-in crops from existing project photography, captioned with material
// words already used in each project's own description — no new photography.
const materials = [
  {
    image: "/images/eklavya/image-18-1.jpg",
    caption: "Fluted wood and cane",
  },
  {
    image: "/images/eklavya/image-15-1.jpg",
    caption: "Imported marble",
  },
  {
    image: "/images/kids-room/kids-room-02.jpg",
    caption: "Painted cabinetry",
  },
  {
    image: "/images/projects/master-bedroom-02.jpg",
    caption: "Glass and mirror",
  },
  {
    image: "/images/projects/present-room-01.jpg",
    caption: "Warm timber",
  },
];

export default function MaterialityStrip() {
  return (
    <section className="bg-cream-light px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex max-w-2xl flex-col items-start gap-3 text-left">
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
            Materials chosen for how they age
          </h2>
          <p className="text-base leading-relaxed text-ink/75">
            Marble, brass, timber and glass. We pick each one for how it feels underhand and how it wears over years of daily use.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {materials.map(({ image, caption }) => (
            <figure key={image + caption} className="flex flex-col gap-3 bg-cream p-2 pb-3">
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={image}
                  alt={caption}
                  fill
                  sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-1 text-sm text-ink">
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
