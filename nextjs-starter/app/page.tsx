import React from 'react';
import { Metadata } from 'next';
import Image from "next/image";
import Link from "next/link";
import PricingSection from '@/components/PricingSection';
import GlobalHeader from '@/components/GlobalHeader';
import GlobalFooter from '@/components/GlobalFooter';
import FadeIn from '@/components/FadeIn';
import MissionMap from '@/components/MissionMap';
import AccordionFAQ from '@/components/AccordionFAQ';
import ReviewsDossier from '@/components/ReviewsDossier';
import JsonLd from '@/components/JsonLd';
import { buildFAQPage } from '@/lib/schema/faqPage';
import { signatureTourProduct } from '@/lib/schema/product';

export const metadata: Metadata = {
  title: 'Yellowstone ATV Tours | West Yellowstone & Island Park',
  description: 'Guided passenger-only ATV tours near West Yellowstone in Island Park, Idaho. Family-friendly, no experience needed. Book direct.',
  alternates: {
    canonical: 'https://nomadyellowstone.com/',
  },
  openGraph: {
    title: 'Yellowstone ATV Tours | West Yellowstone & Island Park',
    description: 'Guided passenger-only ATV tours near West Yellowstone in Island Park, Idaho. Family-friendly, no experience needed. Book direct.',
    url: 'https://nomadyellowstone.com/',
    images: [{ url: '/sawtelle.png', width: 1200, height: 630, alt: 'Nomad Yellowstone guided ATV tour in Island Park backcountry' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yellowstone ATV Tours | West Yellowstone & Island Park',
    description: 'Guided passenger-only ATV tours near West Yellowstone in Island Park, Idaho. Family-friendly, no experience needed. Book direct.',
    images: ['/sawtelle.png'],
  },
};

const faqData = [
  {
    question: "Is a Nomad Yellowstone ATV tour safe for children?",
    answer: "Yes. Nomad Yellowstone tours are 100% guide-driven, accommodating passengers ages 5 and older. Child car seats can be secured in the rear stadium seats of the Can-Am Commander Max XT."
  },
  {
    question: "Do you offer self-drive ATV rentals in Island Park?",
    answer: "No. Nomad Yellowstone operates strictly as a passenger-only guided experience. Professional guides handle the driving. We do not offer self-drive rentals."
  },
  {
    question: "What is the Nomad Yellowstone cancellation policy?",
    answer: "Secure bookings require a credit card hold, but guests are not charged until the tour reservation is officially confirmed by the Island Park base camp. Free cancellation up to 24 hours before departure."
  },
  {
    question: "What should passengers wear for a Yellowstone backcountry ATV tour?",
    answer: "Passengers should wear closed-toe shoes, long pants, and layered clothing. The high-altitude route along the Continental Divide often experiences rapid temperature drops, so layers are essential."
  },
  {
    question: "What is the maximum group size for Nomad Yellowstone tours?",
    answer: "Each vehicle accommodates up to 5 passengers. We sell individual seats on our guided tours, meaning you can book for groups of any size up to the vehicle's capacity."
  },
  {
    question: "Where do Nomad Yellowstone guided tours depart from?",
    answer: "Nomad Yellowstone tours depart from the base camp in Island Park, Idaho. The launch point provides immediate access to the Yellowstone and Grand Teton backcountry trail systems."
  },
  {
    question: "How does Nomad Yellowstone differ from standard Yellowstone National Park bus tours?",
    answer: "Nomad Yellowstone utilizes off-road Can-Am Commander ATVs to navigate rugged, unpaved backcountry ridges outside the main paved loops. This provides deep wilderness access to 10,000-foot peaks that commercial tour buses and standard highway vehicles cannot reach."
  }
];

export default function Home() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://nomadyellowstone.com/#website",
    "url": "https://nomadyellowstone.com/",
    "name": "Nomad Yellowstone",
    "description": "Nomad Yellowstone provides fully-guided Can-Am Commander ATV backcountry tours originating in Island Park, Idaho.",
    "publisher": {
      "@id": "https://nomadyellowstone.com/#business"
    }
  };

  const marqueePhotos = [
    { src: "/creek_bw_film.png", alt: "Guided Can-Am Commander crossing a backcountry creek in Island Park, Idaho" },
    { src: "/utv-muddy-tire.jpg", alt: "Close-up of Can-Am Commander off-road tire on rugged Island Park backcountry trail" },
    { src: "/moody-silhouette.jpg", alt: "Passenger-only ATV tour ascending a misty Continental Divide ridge near Yellowstone" },
    { src: "/creek_bw_film.png", alt: "Backcountry stream crossing on a Nomad Yellowstone guided UTV expedition" },
    { src: "/utv-muddy-tire.jpg", alt: "High-clearance UTV suspension navigating rocky Caribou-Targhee forest trails" },
    { src: "/moody-silhouette.jpg", alt: "Evening views along the Continental Divide outside West Yellowstone" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-body bg-background text-foreground selection:bg-accent selection:text-white overflow-x-hidden">
      <JsonLd data={websiteSchema} />
      <JsonLd data={buildFAQPage(faqData)} />
      <JsonLd data={signatureTourProduct} />

      {/* Navigation Header */}
      <GlobalHeader />

      <main className="flex-grow flex flex-col relative w-full pt-20 md:pt-32">

        {/* SECTION 1: HERO */}
        <section className="relative w-full py-16 md:py-24 flex flex-col items-center overflow-hidden bg-transparent z-10">
          <div className="w-full text-center mb-8 z-20 relative px-4 max-w-4xl mx-auto">
            <FadeIn>
              <div className="flex flex-col items-center justify-center">
                <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] text-nomad-black uppercase leading-[0.9] tracking-tight mb-4 text-distressed drop-shadow-md">
                  Guided ATV Tours Near<br />
                  <span className="text-nomad-red font-light">West Yellowstone</span>
                  <span className="block text-2xl md:text-3xl lg:text-4xl mt-2 tracking-wide font-normal text-nomad-black/80">— Island Park, Idaho —</span>
                </h1>
                <p className="text-base md:text-lg text-nomad-black/90 max-w-2xl mx-auto leading-relaxed mb-8">
                  Fully guided, passenger-only ATV tours in Island Park, Idaho — about 20 minutes from the West Yellowstone park entrance. Our professional guides do the driving while your family rides along, enjoys 10,000-foot backcountry summit views, and spots wildlife. No experience needed. Ages 5+.
                </p>

                {/* Primary 2027 CTA Group */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                  <Link
                    href="/booking"
                    className="btn-primary px-10 py-4 text-base md:text-lg shadow-xl hover:scale-105 transition-all font-bold"
                  >
                    BOOK 2027 TOUR (15% OFF) →
                  </Link>
                  <a
                    href="tel:+12087452088"
                    className="font-mono text-sm md:text-base font-bold text-nomad-black/90 hover:text-nomad-red transition-colors flex items-center gap-2 border-2 border-nomad-black/20 px-6 py-4 rounded-sm hover:border-nomad-red bg-nomad-paper/60 shadow-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-nomad-red">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    (208) 745-2088
                  </a>
                </div>

                {/* Minimalist Trust & Status Line */}
                <div className="flex items-center justify-center gap-3 md:gap-5 text-xs font-mono text-nomad-black/75 flex-wrap">
                  <span className="text-[#00aa6c] font-bold">★★★★★ 5.0 TripAdvisor</span>
                  <span className="text-nomad-red">·</span>
                  <span>Passenger-Only (We Drive)</span>
                  <span className="text-nomad-red">·</span>
                  <span>Zero Vehicle Liability</span>
                  <span className="text-nomad-red">·</span>
                  <span>Ages 5+</span>
                  <span className="text-nomad-red">·</span>
                  <span className="text-nomad-red font-bold">2027 Season Opens May 15</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Original Kodak Film Strip Carousel */}
          <div className="relative w-full h-[35vh] md:h-[50vh] flex flex-col">
            <div className="flex-grow relative w-full flex flex-row">
              <div className="flex flex-row h-full min-w-full group">
                <div className="animate-marquee flex flex-row shrink-0 gap-8 pr-8 h-full">
                  {marqueePhotos.map((photo, idx) => (
                    <div key={idx} className="relative h-full aspect-[4/3] sm:aspect-[3/2] flex-shrink-0 bg-nomad-black p-3 sm:p-5 flex flex-col gap-3 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-xl">
                      {/* Top film margin */}
                      <div className="relative w-full h-8 sm:h-12 flex-shrink-0 flex justify-between items-center overflow-hidden">
                        <div className="absolute inset-0 z-0 opacity-80" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='48' viewBox='0 0 80 48'%3E%3Cmask id='m'%3E%3Crect width='80' height='48' fill='white'/%3E%3Crect x='24' y='14' width='32' height='20' rx='4' fill='black'/%3E%3C/mask%3E%3Crect width='80' height='48' fill='%231a1a1a' mask='url(%23m)'/%3E%3C/svg%3E\")", backgroundRepeat: "repeat-x", backgroundPosition: "center top", backgroundSize: "auto 100%" }}></div>
                        <span className="text-[#a13d2d] font-mono text-[10px] sm:text-xs z-10 font-bold px-2 tracking-[0.2em] ml-4 mix-blend-screen opacity-90">KODAK 400TX</span>
                        <span className="text-[#a13d2d] font-mono text-[10px] sm:text-xs z-10 font-bold px-2 tracking-[0.2em] mr-4 mix-blend-screen opacity-90">{`00:00:${(15 + idx * 3).toString().padStart(2, '0')}:${(idx * 12 + 4).toString().padStart(2, '0')}`}</span>
                      </div>

                      {/* Image */}
                      <div className="flex-grow w-full relative">
                        <Image src={photo.src} alt={photo.alt} fill priority={idx < 3} className="object-cover grayscale contrast-125" sizes="(max-width: 768px) 80vw, 40vw" />
                        <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.6)] z-10 pointer-events-none"></div>
                      </div>

                      {/* Bottom film margin */}
                      <div className="relative w-full h-8 sm:h-12 flex-shrink-0 flex justify-between items-center overflow-hidden">
                        <div className="absolute inset-0 z-0 opacity-80" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='48' viewBox='0 0 80 48'%3E%3Cmask id='m'%3E%3Crect width='80' height='48' fill='white'/%3E%3Crect x='24' y='14' width='32' height='20' rx='4' fill='black'/%3E%3C/mask%3E%3Crect width='80' height='48' fill='%231a1a1a' mask='url(%23m)'/%3E%3C/svg%3E\")", backgroundRepeat: "repeat-x", backgroundPosition: "center bottom", backgroundSize: "auto 100%", transform: "scaleY(-1)" }}></div>
                        <span className="text-[#a13d2d] font-mono text-[10px] sm:text-xs z-10 font-bold px-2 tracking-[0.2em] ml-8 mix-blend-screen opacity-90">{10 + idx}</span>
                        <span className="text-[#a13d2d] font-mono text-[10px] sm:text-xs z-10 font-bold px-2 tracking-[0.2em] mr-8 mix-blend-screen opacity-90">{10 + idx}A</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="animate-marquee flex flex-row shrink-0 gap-8 pr-8 h-full" aria-hidden="true">
                  {marqueePhotos.map((photo, idx) => (
                    <div key={`dup-${idx}`} className="relative h-full aspect-[4/3] sm:aspect-[3/2] flex-shrink-0 bg-nomad-black p-3 sm:p-5 flex flex-col gap-3 shadow-2xl border border-white/5 rounded-xl">
                      {/* Top film margin */}
                      <div className="relative w-full h-8 sm:h-12 flex-shrink-0 flex justify-between items-center overflow-hidden">
                        <div className="absolute inset-0 z-0 opacity-80" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='48' viewBox='0 0 80 48'%3E%3Cmask id='m'%3E%3Crect width='80' height='48' fill='white'/%3E%3Crect x='24' y='14' width='32' height='20' rx='4' fill='black'/%3E%3C/mask%3E%3Crect width='80' height='48' fill='%231a1a1a' mask='url(%23m)'/%3E%3C/svg%3E\")", backgroundRepeat: "repeat-x", backgroundPosition: "center top", backgroundSize: "auto 100%" }}></div>
                        <span className="text-[#a13d2d] font-mono text-[10px] sm:text-xs z-10 font-bold px-2 tracking-[0.2em] ml-4 mix-blend-screen opacity-90">KODAK 400TX</span>
                        <span className="text-[#a13d2d] font-mono text-[10px] sm:text-xs z-10 font-bold px-2 tracking-[0.2em] mr-4 mix-blend-screen opacity-90">{`00:00:${(15 + (idx + 6) * 3).toString().padStart(2, '0')}:${((idx + 6) * 12 + 4).toString().padStart(2, '0')}`}</span>
                      </div>

                      {/* Image */}
                      <div className="flex-grow w-full relative">
                        <Image src={photo.src} alt="" fill className="object-cover grayscale contrast-125" sizes="(max-width: 768px) 80vw, 40vw" />
                        <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.6)] z-10 pointer-events-none"></div>
                      </div>

                      {/* Bottom film margin */}
                      <div className="relative w-full h-8 sm:h-12 flex-shrink-0 flex justify-between items-center overflow-hidden">
                        <div className="absolute inset-0 z-0 opacity-80" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='48' viewBox='0 0 80 48'%3E%3Cmask id='m'%3E%3Crect width='80' height='48' fill='white'/%3E%3Crect x='24' y='14' width='32' height='20' rx='4' fill='black'/%3E%3C/mask%3E%3Crect width='80' height='48' fill='%231a1a1a' mask='url(%23m)'/%3E%3C/svg%3E\")", backgroundRepeat: "repeat-x", backgroundPosition: "center bottom", backgroundSize: "auto 100%", transform: "scaleY(-1)" }}></div>
                        <span className="text-[#a13d2d] font-mono text-[10px] sm:text-xs z-10 font-bold px-2 tracking-[0.2em] ml-8 mix-blend-screen opacity-90">{10 + idx + 6}</span>
                        <span className="text-[#a13d2d] font-mono text-[10px] sm:text-xs z-10 font-bold px-2 tracking-[0.2em] mr-8 mix-blend-screen opacity-90">{10 + idx + 6}A</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST BANNER */}
        <section className="w-full bg-nomad-black py-4 border-y border-white/5 relative z-20 shadow-xl">
          <div className="container mx-auto px-4 overflow-hidden">
            <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-14 font-mono text-[11px] md:text-xs tracking-widest text-nomad-paper/70 uppercase text-center w-full">
              <FadeIn delay={0.1} className="flex items-center gap-2"><span className="text-nomad-red font-bold">✪</span> USFS Permitted &amp; Insured</FadeIn>
              <FadeIn delay={0.2} className="flex items-center gap-2"><span className="text-nomad-red font-bold">✚</span> Wilderness First Responder Guides</FadeIn>
              <FadeIn delay={0.3} className="flex items-center gap-2"><span className="text-nomad-red font-bold">★</span> Top-Rated on TripAdvisor</FadeIn>
              <FadeIn delay={0.4} className="flex items-center gap-2"><span className="text-nomad-red font-bold">✓</span> You Never Pay For Vehicle Damage</FadeIn>
            </div>
          </div>
        </section>

        {/* SECTION 2: THE 3 CORE PILLARS */}
        <section id="about" className="py-24 md:py-36 bg-transparent relative z-10">
          <div className="container mx-auto px-6 max-w-6xl">
            <FadeIn className="text-center mb-16 md:mb-20">
              <span className="font-mono text-nomad-red text-xs md:text-sm tracking-[0.25em] mb-3 block font-bold uppercase">
                The Passenger-Only Difference
              </span>
              <h2 className="font-heading text-4xl md:text-6xl font-black text-nomad-black uppercase tracking-tight mb-4">
                Elevated Backcountry Expeditions
              </h2>
              <p className="text-base md:text-lg text-nomad-black/75 max-w-2xl mx-auto leading-relaxed">
                Why families, photographers, and travelers choose Nomad Yellowstone over stressful self-drive rentals.
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Pillar 1 */}
              <FadeIn delay={0.1} className="bg-nomad-paper p-8 rounded-sm border border-nomad-black/10 shadow-lg flex flex-col justify-between hover:border-nomad-red/40 transition-colors">
                <div>
                  <span className="font-mono text-xs text-nomad-red font-bold tracking-widest block mb-4">01 // EFFORTLESS ACCESS</span>
                  <h3 className="font-heading text-2xl md:text-3xl uppercase text-nomad-black mb-3">You Ride. We Pilot.</h3>
                  <p className="text-sm text-nomad-black/80 leading-relaxed mb-6">
                    Forget white-knuckling unfamiliar logging roads or taking on $20,000 in machine damage liability. Our certified guides handle 100% of the driving so you can relax, shoot photos, and spot wildlife with active two-way headsets.
                  </p>
                </div>
                <div className="pt-4 border-t border-nomad-black/10 flex flex-wrap gap-2 font-mono text-[10px] text-nomad-black/60 uppercase">
                  <span className="bg-nomad-black/5 px-2 py-1 rounded">Zero Liability</span>
                  <span className="bg-nomad-black/5 px-2 py-1 rounded">2-Way Headsets</span>
                  <span className="bg-nomad-black/5 px-2 py-1 rounded">WFR Certified</span>
                </div>
              </FadeIn>

              {/* Pillar 2 */}
              <FadeIn delay={0.2} className="bg-nomad-paper p-8 rounded-sm border border-nomad-black/10 shadow-lg flex flex-col justify-between hover:border-nomad-red/40 transition-colors">
                <div>
                  <span className="font-mono text-nomad-red font-bold tracking-widest block mb-4">02 // UNTOUCHED TERRAIN</span>
                  <h3 className="font-heading text-2xl md:text-3xl uppercase text-nomad-black mb-3">Beyond The Pavement.</h3>
                  <p className="text-sm text-nomad-black/80 leading-relaxed mb-6">
                    Over 99% of Yellowstone visitors never leave the crowded highway loops. We ascend remote backcountry ridges and private alpine summits along the Continental Divide that rental cars, tour buses, and standard vehicles cannot reach.
                  </p>
                </div>
                <div className="pt-4 border-t border-nomad-black/10 flex flex-wrap gap-2 font-mono text-[10px] text-nomad-black/60 uppercase">
                  <span className="bg-nomad-black/5 px-2 py-1 rounded">10,000-Ft Peaks</span>
                  <span className="bg-nomad-black/5 px-2 py-1 rounded">Continental Divide</span>
                  <span className="bg-nomad-black/5 px-2 py-1 rounded">No Crowds</span>
                </div>
              </FadeIn>

              {/* Pillar 3 */}
              <FadeIn delay={0.3} className="bg-nomad-paper p-8 rounded-sm border border-nomad-black/10 shadow-lg flex flex-col justify-between hover:border-nomad-red/40 transition-colors">
                <div>
                  <span className="font-mono text-nomad-red font-bold tracking-widest block mb-4">03 // ALL AGES</span>
                  <h3 className="font-heading text-2xl md:text-3xl uppercase text-nomad-black mb-3">Built For Every Generation.</h3>
                  <p className="text-sm text-nomad-black/80 leading-relaxed mb-6">
                    From five-year-olds in secure child car seats to grandparents in heated stadium seats, our high-clearance Can-Am Commander fleet makes rugged wilderness exploration comfortable and safe for all ages.
                  </p>
                </div>
                <div className="pt-4 border-t border-nomad-black/10 flex flex-wrap gap-2 font-mono text-[10px] text-nomad-black/60 uppercase">
                  <span className="bg-nomad-black/5 px-2 py-1 rounded">Ages 5 to 85+</span>
                  <span className="bg-nomad-black/5 px-2 py-1 rounded">Child Seats OK</span>
                  <span className="bg-nomad-black/5 px-2 py-1 rounded">Heated Stadium Seats</span>
                </div>
              </FadeIn>
            </div>

            {/* Rental vs Guided Comparison Banner */}
            <div className="mt-12 p-6 bg-nomad-paper/90 border border-nomad-black/15 rounded-sm flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
              <div className="text-left">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-nomad-red block mb-1">
                  Deciding Between a Rental and Guided Tour?
                </span>
                <p className="text-sm text-nomad-black/85 font-medium">
                  Compare damage deposits, driving stress, vehicle liability, family safety, and total costs.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <Link
                  href="/rental-vs-guided"
                  className="font-mono text-xs font-bold uppercase tracking-wider px-4 py-2.5 bg-nomad-black text-white hover:bg-nomad-red transition-colors rounded-sm shadow-sm"
                >
                  Rental vs Guided Matrix →
                </Link>
                <Link
                  href="/west-yellowstone-atv-tours"
                  className="font-mono text-xs font-bold uppercase tracking-wider px-4 py-2.5 border border-nomad-black/20 text-nomad-black hover:border-nomad-red hover:text-nomad-red transition-colors rounded-sm"
                >
                  West Yellowstone Guide →
                </Link>
              </div>
            </div>

            <div className="mt-10 text-center">
              <Link href="/booking" className="btn-primary px-10 py-4 text-base hover:text-white transition-colors inline-block font-bold">
                EXPLORE 2027 DATES &amp; SAVE 15% →
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 4: PRICING VALUE STACK */}
        <PricingSection />

        {/* SECTION 5: THE DIVIDER BAR */}
        <section className="relative py-28 w-full flex items-center justify-center border-y border-nomad-black/10">
          <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
            <h2 className="font-heading text-5xl md:text-7xl text-nomad-black uppercase tracking-widest text-distressed drop-shadow-sm mb-4">NO CROWDS. JUST DIRT.</h2>
            <p className="text-base md:text-lg text-nomad-black/75 leading-relaxed">
              Experience the Yellowstone backcountry the way it was meant to be seen: deep in the mountains, surrounded by wildlife, with an expert local guide at the wheel.
            </p>
          </div>
        </section>

        {/* SECTION 6: INTERACTIVE MISSION MAP */}
        <MissionMap />

        {/* SECTION 6.25: REVIEWS DOSSIER */}
        <ReviewsDossier />

        {/* SECTION 6.5: ACCORDION FAQ */}
        <section className="py-24 bg-transparent relative z-10 w-full">
          <div className="container mx-auto px-4 max-w-5xl">
            <FadeIn>
              <h2 className="font-heading text-4xl text-nomad-black text-center uppercase mb-2 text-distressed drop-shadow-sm">Frequently Asked Questions</h2>
              <p className="font-mono text-sm text-nomad-red font-bold tracking-widest text-center uppercase mb-12 drop-shadow-sm">// Tour Information</p>
              <AccordionFAQ items={faqData} defaultOpenIndex={0} />
            </FadeIn>
            <FadeIn delay={0.2} className="mt-12 text-center text-sm font-medium text-nomad-black/70 max-w-2xl mx-auto border-t border-nomad-black/10 pt-6">
              For extensive safety protocols regarding vehicle harnesses, guide satellite communication, and terrain specifications, consult the <Link href="/safety" className="text-nomad-red hover:underline decoration-1 underline-offset-4">Safety & Specs Hub</Link>.
            </FadeIn>
          </div>
        </section>

        {/* SECTION 7: FINAL CALL */}
        <section className="py-32 relative flex items-center justify-center overflow-hidden z-10 border-t border-[rgba(0,0,0,0.1)]">
          <Image src="/sawtelle.png" alt="Sawtelle Peak backcountry overlook in Island Park, Idaho" fill sizes="100vw" className="object-cover opacity-15 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-nomad-paper via-transparent to-transparent opacity-50 pointer-events-none"></div>

          <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
            <FadeIn>
              <h2 className="font-heading text-6xl md:text-8xl text-nomad-black uppercase mb-6 opacity-100 text-distressed drop-shadow-md">Book For<br />2027</h2>
              <p className="text-base md:text-lg text-nomad-black/80 leading-relaxed mb-8">
                Ready to experience the Yellowstone backcountry next summer? Our 2026 season has concluded, and 2027 passenger-only ATV tour reservations are open with an exclusive 15% Early Bird discount.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/booking" className="btn-primary px-12 py-6 text-xl">
                  CHECK 2027 AVAILABILITY (15% OFF)
                </Link>
                <a href="tel:+12087452088" className="font-mono text-lg font-bold text-nomad-black hover:text-nomad-red transition-colors">
                  (208) 745-2088
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      <GlobalFooter />
    </div>
  );
}
