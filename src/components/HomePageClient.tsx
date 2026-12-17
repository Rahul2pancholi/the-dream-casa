"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/data/projects";
import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import WhyDreamCasa from "@/components/WhyDreamCasa";
import ProjectsSection from "@/components/ProjectsSection";
import ProcessOverview from "@/components/ProcessOverview";
import MaterialityStrip from "@/components/MaterialityStrip";
import StatsBar from "@/components/StatsBar";
import FounderSection from "@/components/FounderSection";
import CtaBanner from "@/components/CtaBanner";
import SiteFooter from "@/components/SiteFooter";
import InquiryModal from "@/components/InquiryModal";

const featuredCaseStudy = projectsData.find((p) => p.id === "eklavya-residence-execution")!;

export default function HomePageClient() {
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);

  const handleOpenModal = () => setIsInquiryModalOpen(true);
  const handleCloseModal = () => setIsInquiryModalOpen(false);

  return (
    <div className="flex flex-1 flex-col">
      {/* Navbar Header with Modal Trigger */}
      <SiteHeader onOpenInquiryModal={handleOpenModal} />

      <main className="flex flex-1 flex-col">
        {/* Hero Section with Modal Trigger */}
        <Hero onOpenInquiryModal={handleOpenModal} />

        {/* Portfolio Showcase */}
        <ProjectsSection limit={4} showViewAllCTA={true} hideFilters={true} />

        {/* Studio Intro */}
        <section className="bg-kota px-6 py-20 text-cream-light sm:px-10 lg:px-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-6">
            <p className="max-w-[34ch] font-serif text-2xl leading-snug sm:text-3xl lg:text-4xl">
              A founder-led interior design studio in Indore and Ahmedabad, established in 2025 and selective about the projects it takes on.
            </p>
            <Link
              href="/about"
              className="border-b border-gold-light pb-1 text-sm text-cream-light transition-colors hover:text-gold-light"
            >
              Meet the studio
            </Link>
          </div>
        </section>

        {/* Why Choose Dream Casa */}
        <WhyDreamCasa />

        {/* Featured Case Study */}
        <section className="bg-primary px-6 py-24 text-white sm:px-10 lg:px-16 border-y border-gold/20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:items-center">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-gold/30 lg:col-span-7">
              <Image
                src={featuredCaseStudy.image}
                alt={featuredCaseStudy.title}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
              <span className="absolute left-3 top-3 bg-cream-light/90 px-2.5 py-1 text-xs text-ink">
                {featuredCaseStudy.typeLabel}
              </span>
            </div>
            <div className="flex flex-col items-start gap-4 lg:col-span-5">
              <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl">
                {featuredCaseStudy.title}
              </h2>
              <p className="text-sm leading-relaxed text-dark-body sm:text-base">
                {featuredCaseStudy.description}
              </p>
              <Link
                href={`/projects/${featuredCaseStudy.id}`}
                className="mt-2 border border-gold px-6 py-3.5 text-sm text-gold-light transition-colors hover:bg-gold hover:text-cream-light"
              >
                Read the case study
              </Link>
            </div>
          </div>
        </section>

        {/* Process Overview */}
        <ProcessOverview onOpenInquiryModal={handleOpenModal} />

        {/* Materiality Strip */}
        <MaterialityStrip />

        {/* Stats Bar */}
        <StatsBar />

        {/* Founder Section */}
        <FounderSection />

        {/* CTA Banner with Modal Trigger */}
        <CtaBanner onOpenInquiryModal={handleOpenModal} />
      </main>

      {/* Footer */}
      <SiteFooter />

      {/* Instant Lead Capture Modal */}
      <InquiryModal isOpen={isInquiryModalOpen} onClose={handleCloseModal} />
    </div>
  );
}
