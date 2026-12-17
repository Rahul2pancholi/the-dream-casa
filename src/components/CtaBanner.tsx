import Image from "next/image";
import Link from "next/link";

interface CtaBannerProps {
  onOpenInquiryModal?: () => void;
}

export default function CtaBanner({ onOpenInquiryModal }: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 px-6 sm:px-10 lg:px-16">
      <Image
        src="/images/hero/cta-living-room.jpg"
        alt="Elegant living room by The Dream Casa"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/80" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-center text-center">
        <div className="max-w-2xl flex flex-col items-center gap-6">
          <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl">
            Your space should feel like no one else&apos;s.
          </h2>
          <p className="text-sm text-white/80">
            Begin a conversation about your home, your vision and how we can bring it to life.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            {onOpenInquiryModal ? (
              <button
                type="button"
                onClick={onOpenInquiryModal}
                className="bg-gold px-7 py-3.5 text-sm text-white transition-colors hover:bg-gold-dark"
              >
                Book a free consultation
              </button>
            ) : (
              <Link
                href="/contact"
                className="border border-white px-7 py-3.5 text-sm text-white transition-colors hover:bg-cream-light hover:text-ink"
              >
                Send an enquiry
              </Link>
            )}

            <Link
              href="/projects"
              className="px-2 py-3.5 text-sm text-white underline decoration-gold-light underline-offset-4 transition-colors hover:text-gold-light"
            >
              See our projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
