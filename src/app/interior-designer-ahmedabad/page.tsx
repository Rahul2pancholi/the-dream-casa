import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import PageHero from "@/components/PageHero";
import StatsBar from "@/components/StatsBar";
import CtaBanner from "@/components/CtaBanner";
import SiteFooter from "@/components/SiteFooter";
import { MapPin, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Best Interior Designer in Ahmedabad",
  description:
    "Looking for the best interior designer in Ahmedabad? The Dream Casa's Bodakdev, SG Highway studio delivers 3D photorealistic renders and 100% turnkey site execution led by Founder Poorti Jain.",
  alternates: {
    canonical: "https://thedreamcasa.in/interior-designer-ahmedabad",
  },
  openGraph: {
    title: "Best Interior Designer in Ahmedabad | The Dream Casa",
    description:
      "Bodakdev, SG Highway studio delivering 3D renders, transparent BOQs, and 100% turnkey site execution led by Founder Poorti Jain — luxury interiors across Ahmedabad.",
    url: "https://thedreamcasa.in/interior-designer-ahmedabad",
  },
};

const ahmedabadAreas = [
  "Bodakdev",
  "SG Highway",
  "Prahlad Nagar",
  "Satellite",
  "Ambli",
  "Thaltej",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://thedreamcasa.in/" },
    { "@type": "ListItem", position: 2, name: "Interior Designer in Ahmedabad", item: "https://thedreamcasa.in/interior-designer-ahmedabad" },
  ],
};

export default function InteriorDesignerAhmedabadPage() {
  return (
    <div className="flex flex-1 flex-col bg-cream-light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main className="flex flex-1 flex-col">
        <PageHero
          eyebrow="Ahmedabad Studio"
          title="Best Interior Designer in Ahmedabad"
          description="The Dream Casa's Bodakdev, SG Highway studio brings the same 3D-render-first process and turnkey execution standard from our Indore studio to homes across Ahmedabad."
          meta={["Poorti Jain, Founder", "Ahmedabad Studio", "Bodakdev, SG Highway"]}
        />

        {/* Local Intro & Service Area */}
        <section className="bg-cream-light py-14 sm:py-16 px-6 sm:px-10 lg:px-16 border-b border-ink/10">
          <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-7">
              <h2 className="font-serif text-2xl leading-tight text-ink sm:text-3xl">
                Interior Design &amp; Turnkey Execution in Ahmedabad
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Our <strong className="font-semibold text-ink">interior design studio SG Highway
                Ahmedabad</strong> homeowners visit is in Bodakdev, led on the ground by
                <strong className="font-semibold text-ink"> Poorti Jain interior designer Ahmedabad</strong>
                clients work with directly, running the same process here as in Indore — a
                photorealistic 3D render and fixed, itemized BOQ before any site work begins,
                followed by turnkey execution under one accountable project lead.
              </p>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Every Ahmedabad engagement starts with an on-site or video site audit to record
                measurements, plumbing, and electrical points, followed by a full 3D render of the
                proposed layout for your approval before any material is ordered. We use IS:710 BWP
                marine ply for carcass work and Blum or Hafele hardware for kitchens and wardrobes —
                the same specification we hold across both studios, so quality doesn&rsquo;t vary by
                city.
              </p>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                The Dream Casa Ahmedabad works across two ends of the same standard: as a
                <strong className="font-semibold text-ink"> residential interior designer in
                Ahmedabad</strong> for homes and apartments, and as a
                <strong className="font-semibold text-ink"> luxury interior designer in
                Ahmedabad</strong> for larger villas and penthouses. What puts us among the top
                interior designers in Ahmedabad our clients talk to isn&rsquo;t a bigger portfolio —
                it&rsquo;s being an actual <strong className="font-semibold text-ink">turnkey
                interior designer in Ahmedabad</strong>, where one team carries the project from
                design to handover.
              </p>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {[
                  "3D renders before any site work begins",
                  "Fixed, itemized BOQ — no surprise costs",
                  "One accountable project lead on site",
                  "Deep-cleaned, inspected handover",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-xs font-medium text-ink">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-ink px-7 py-3.5 text-xs font-semibold tracking-widest text-ink uppercase hover:bg-ink hover:text-cream-light transition-all"
                >
                  Book a Consultation <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                <MapPin className="h-3.5 w-3.5" />
                Areas We Serve in Ahmedabad
              </div>
              <div className="flex flex-wrap gap-2">
                {ahmedabadAreas.map((area) => (
                  <span
                    key={area}
                    className="border border-ink/15 px-3.5 py-1.5 text-xs font-medium text-ink"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <div className="mt-4 aspect-[4/3] w-full overflow-hidden border border-ink/10">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.697926177579!2d72.5085!3d23.0375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjCsMDInMTUuMCJOIDcywrAzMCczMC46IkU!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="The Dream Casa Studio, Bodakdev, SG Highway, Ahmedabad"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Design Capability Preview — honest framing: process/quality shown via real studio renders, not claimed as Ahmedabad site work */}
        <section className="bg-cream-light py-14 sm:py-16 px-6 sm:px-10 lg:px-16 border-b border-ink/10">
          <div className="mx-auto max-w-7xl">
            <div className="flex max-w-2xl flex-col items-start gap-3 text-left">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                <span className="h-px w-8 bg-gold" />
                What to Expect
              </div>
              <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
                The Same Design Standard, Now in Ahmedabad
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                A preview of our 3D design process — the same photorealistic render quality and
                material detailing we bring to every Ahmedabad consultation.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { image: "/images/projects/living-kitchen-01.jpg", caption: "Living & Kitchen" },
                { image: "/images/projects/master-bedroom-01.jpg", caption: "Master Bedroom" },
                { image: "/images/kids-room/kids-room-01.jpg", caption: "Kids Room" },
              ].map(({ image, caption }) => (
                <div key={image} className="flex flex-col gap-3">
                  <div className="relative aspect-square w-full overflow-hidden border border-ink/10">
                    <Image src={image} alt={caption} fill sizes="33vw" className="object-cover" />
                  </div>
                  <span className="text-xs font-semibold tracking-wide text-ink uppercase">{caption}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-gold uppercase hover:translate-x-1 transition-transform"
              >
                See Our Full Portfolio <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Ahmedabad-Specific FAQ */}
        <section className="bg-cream-light py-14 sm:py-16 px-6 sm:px-10 lg:px-16 border-b border-ink/10">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-serif text-2xl leading-tight text-ink sm:text-3xl">
              Working With Us in Ahmedabad
            </h2>
            <div className="mt-8 flex flex-col divide-y divide-ink/10">
              {[
                {
                  q: "Do you handle Ahmedabad projects the same way as Indore projects?",
                  a: "Yes — the same 3D-render-first process, itemized BOQ, and material specification apply in both cities. The only difference is which of our two studios coordinates your project.",
                },
                {
                  q: "How do site visits work if I'm outside SG Highway or Bodakdev?",
                  a: "We cover Prahlad Nagar, Satellite, Ambli, and Thaltej directly from our Bodakdev studio, and take on projects further out on a project-by-project basis — mention your location when you enquire and we'll confirm coverage.",
                },
                {
                  q: "Can I see the 3D render remotely before committing?",
                  a: "Yes — renders are shared digitally for your review and sign-off regardless of whether you visit the studio in person or coordinate the project remotely.",
                },
                {
                  q: "Ahmedabad me ghar ka interior design karwane ka process kya hai?",
                  a: "Sabse pehle site visit aur measurement hota hai, uske baad 3D render aur fixed itemized BOQ approve karwate hain — jo screen par dikhta hai wahi site par banta hai. Turnkey execution ke baad deep-cleaned, inspected handover milta hai.",
                },
              ].map(({ q, a }) => (
                <div key={q} className="py-5">
                  <h3 className="font-serif text-base text-ink">{q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <StatsBar />
        <CtaBanner />
      </main>
      <SiteFooter />
    </div>
  );
}
