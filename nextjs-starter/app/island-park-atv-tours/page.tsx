import React from 'react';
import Image from "next/image";
import Link from "next/link";
import PricingSection from '@/components/PricingSection';
import ReviewsDossier from '@/components/ReviewsDossier';
import GlobalHeader from '@/components/GlobalHeader';
import GlobalFooter from '@/components/GlobalFooter';
import FadeIn from '@/components/FadeIn';
import AccordionFAQ from '@/components/AccordionFAQ';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbList } from '@/lib/schema/breadcrumbList';
import { buildFAQPage } from '@/lib/schema/faqPage';
import { signatureTourProduct } from '@/lib/schema/product';

export const metadata = {
    title: "Island Park ATV Tours | Guided & Passenger-Only | Nomad",
    description: "Guided, passenger-only ATV tours in Island Park, Idaho — 20 minutes from West Yellowstone. Climb Sawtelle Peak (9,866 ft), ages 5+, zero damage deposit.",
    robots: { index: true, follow: true },
    alternates: { canonical: 'https://nomadyellowstone.com/island-park-atv-tours' },
    openGraph: {
        title: "Island Park ATV Tours | Guided & Passenger-Only | Nomad",
        description: "Guided, passenger-only ATV tours departing from Island Park, Idaho. Climb to 9,866-ft Sawtelle Peak overlooks with a certified local driver. Ages 5+, zero damage deposit.",
        url: 'https://nomadyellowstone.com/island-park-atv-tours',
        images: [{ url: '/can-am-commander.jpg', width: 1200, height: 630, alt: 'Can-Am Commander Max XT guided ATV tour in Island Park, Idaho' }],
    },
    twitter: {
        card: 'summary_large_image' as const,
        title: "Island Park ATV Tours | Guided & Passenger-Only | Nomad",
        description: "Guided, passenger-only ATV tours departing from Island Park, Idaho. Ages 5+, zero damage deposit.",
        images: ['/can-am-commander.jpg'],
    },
};

const islandParkFaqData = [
    {
        question: "Where do Nomad Yellowstone ATV tours depart from in Island Park?",
        answer: "All tours depart directly from our Island Park base camp at 4292 US Highway 20, Island Park, ID 83429 — minutes from Mack's Inn, Pond's Lodge, and Henry's Lake, and 20 minutes south of West Yellowstone, Montana. Paved highway access and free on-site parking make arrival effortless."
    },
    {
        question: "Do you offer self-drive ATV rentals in Island Park?",
        answer: "No. Nomad Yellowstone operates strictly as a 100% passenger-only guided tour. Our certified local guides handle all the driving in custom Can-Am Commander Max XT side-by-sides so you avoid $1,500–$3,000 damage deposits, trail navigation stress, and vehicle liability."
    },
    {
        question: "Is an Island Park ATV tour safe for kids and grandparents?",
        answer: "Yes. Because a Wilderness First Responder-certified guide pilots the vehicle, our tours are built for multi-generational families — welcoming guests ages 5 to 85+. Child car seats and boosters strap securely into the 4-point harness system, and stadium-style rear seats give every rider an unobstructed view."
    },
    {
        question: "What trails and landmarks will we see around Island Park?",
        answer: "We explore the Caribou-Targhee National Forest trail network bordering Island Park, including high-elevation ridgelines along the Continental Divide and climbs toward Sawtelle Peak (9,866 ft), with panoramic views of the Island Park Caldera, Henry's Lake, and the Teton Range."
    },
    {
        question: "How long are the tours and what is included?",
        answer: "Each guided tour lasts 2.5 to 3 hours — a convenient half-day adventure that fits easily alongside fly fishing on the Henry's Fork, Mesa Falls, or an afternoon inside Yellowstone. Every seat includes your certified driver/guide, fuel, DOT helmets, goggles, dust buffs, binoculars, and active two-way intercom headsets."
    },
    {
        question: "When is the best time of year for ATV tours in Island Park, Idaho?",
        answer: "Our season runs May 15 through October 31. Late June through August brings alpine wildflowers and warm afternoons; September and October deliver golden aspens, crisp mountain air, and peak elk and moose activity with minimal crowds."
    }
];

const islandParkDriveTimes = [
    { origin: "Mack's Inn / Big Springs", time: "2–5 min", detail: "Right down US-20" },
    { origin: "Pond's Lodge & Buffalo River", time: "5–8 min", detail: "Paved highway" },
    { origin: "Henry's Lake Cabins", time: "10–14 min", detail: "South on US-20" },
    { origin: "Island Park Reservoir / Last Chance", time: "12–16 min", detail: "North on US-20" },
    { origin: "West Yellowstone, MT", time: "20 min", detail: "22 miles south on US-20" },
    { origin: "Ashton, ID / Mesa Falls", time: "35 min", detail: "North via US-20" },
];

export default function IslandParkAtvTours() {
    const touristTripSchema = {
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        "name": "Guided ATV Tour — Island Park, Idaho",
        "description": "A 2.5–3 hour guided passenger-only ATV tour through the Island Park, Idaho backcountry in Caribou-Targhee National Forest. Certified local guides drive custom Can-Am Commander Max XT side-by-sides to high-elevation Continental Divide viewpoints near Sawtelle Peak. Family-friendly, ages 5+, zero damage deposit.",
        "image": "https://nomadyellowstone.com/can-am-commander.jpg",
        "url": "https://nomadyellowstone.com/island-park-atv-tours",
        "touristType": ["Family", "Adventure", "Seniors", "First-time off-road", "Island Park Cabin Guests"],
        "itinerary": {
            "@type": "Place",
            "name": "Island Park, Idaho & Sawtelle Peak Backcountry",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "4292 US Highway 20",
                "addressLocality": "Island Park",
                "addressRegion": "ID",
                "postalCode": "83429",
                "addressCountry": "US"
            }
        },
        "offers": {
            "@type": "Offer",
            "price": "179",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "url": "https://nomadyellowstone.com/booking",
            "validFrom": "2027-05-15",
            "validThrough": "2027-10-31"
        },
        "provider": {
            "@type": "LocalBusiness",
            "@id": "https://nomadyellowstone.com/#business"
        }
    };

    return (
        <div className="min-h-screen flex flex-col font-body bg-background text-foreground selection:bg-accent selection:text-white overflow-x-hidden">
            <JsonLd data={touristTripSchema} />
            <JsonLd data={buildBreadcrumbList([{ name: 'Island Park ATV Tours', url: 'https://nomadyellowstone.com/island-park-atv-tours' }])} />
            <JsonLd data={buildFAQPage(islandParkFaqData)} />
            <JsonLd data={signatureTourProduct} />
            <GlobalHeader />

            <main className="flex-grow flex flex-col relative w-full pt-20 md:pt-32">
                {/* HERO */}
                <section className="relative w-full py-12 md:py-20 flex flex-col items-center overflow-hidden bg-transparent z-10">
                    <div className="w-full text-center mb-8 z-20 relative px-4 max-w-4xl mx-auto">
                        <FadeIn>
                            <div className="flex flex-col items-center justify-center">
                                <span className="font-mono text-nomad-red text-xs md:text-sm tracking-[0.2em] mb-3 block font-bold uppercase drop-shadow-sm">
                                    Departing Directly From 4292 US Hwy 20 · Island Park, ID
                                </span>
                                <h1 className="font-heading text-5xl md:text-7xl lg:text-[5.5rem] text-nomad-black uppercase leading-[0.88] tracking-tight mb-4 text-distressed drop-shadow-md">
                                    ISLAND PARK<br />
                                    <span className="text-nomad-red font-light">ATV TOURS</span>
                                </h1>
                                <p className="font-heading text-lg sm:text-xl md:text-2xl text-nomad-black/85 uppercase tracking-wide mb-4">
                                    100% Guided · Passenger-Only · 500+ Miles of National Forest Trails
                                </p>
                                <p className="text-sm md:text-base lg:text-lg text-nomad-black/90 max-w-2xl mx-auto leading-relaxed mb-8 font-medium">
                                    Staying in an Island Park cabin or visiting Henry&apos;s Lake? Skip the rental deposits and rocky trail stress. Climb into our custom Can-Am Commander Max XT while a local wilderness guide drives you to 10,000-foot Continental Divide summits overlooking the Tetons and Island Park Caldera.
                                </p>

                                {/* Primary CTAs */}
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mx-auto mb-6">
                                    <Link
                                        href="/booking"
                                        className="btn-primary w-full sm:w-auto px-8 py-4 text-base md:text-lg font-bold shadow-xl hover:scale-105 transition-all text-center"
                                    >
                                        BOOK 2027 TOUR (15% OFF) →
                                    </Link>
                                    <a
                                        href="tel:+12087452088"
                                        className="w-full sm:w-auto font-mono text-sm md:text-base font-bold text-nomad-black/90 hover:text-nomad-red transition-colors flex items-center justify-center gap-2 border-2 border-nomad-black/20 px-6 py-4 rounded-sm hover:border-nomad-red bg-nomad-paper/60 shadow-sm"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-nomad-red">
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                                        </svg>
                                        (208) 745-2088
                                    </a>
                                </div>

                                <div className="flex items-center justify-center gap-2 sm:gap-4 text-xs font-mono text-nomad-black/75 flex-wrap">
                                    <span className="text-[#00aa6c] font-bold">★★★★★ 5.0 TripAdvisor</span>
                                    <span className="text-nomad-red">·</span>
                                    <span>We Drive (You Relax)</span>
                                    <span className="text-nomad-red">·</span>
                                    <span>Zero Vehicle Liability</span>
                                    <span className="text-nomad-red">·</span>
                                    <span>Ages 5 to 85+</span>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    <div className="relative w-full h-[35vh] md:h-[50vh] flex flex-col max-w-5xl mx-auto p-4 md:px-6">
                        <div className="relative w-full h-full bg-nomad-black rounded-sm overflow-hidden shadow-2xl border border-white/10">
                            <Image
                                src="/can-am-commander.jpg"
                                alt="Nomad Yellowstone Can-Am Commander Max XT guided ATV tour in Island Park, Idaho"
                                fill
                                className="object-cover"
                                priority
                                sizes="(max-width: 768px) 100vw, 1024px"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />
                            <div className="absolute bottom-4 left-4 z-20 bg-nomad-black/80 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-sm font-mono text-[11px] text-white tracking-widest uppercase">
                                Caribou-Targhee National Forest // Island Park, ID
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 2: ROUTE HIGHLIGHTS & WHAT MAKES ISLAND PARK SPECIAL */}
                <section className="py-16 md:py-24 bg-transparent relative z-10">
                    <div className="container mx-auto px-6 max-w-5xl">
                        <FadeIn>
                            <div className="text-center mb-12">
                                <span className="font-mono text-nomad-red text-xs md:text-sm tracking-[0.2em] font-bold uppercase block mb-2">
                                    Inside the Island Park Caldera
                                </span>
                                <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-nomad-black uppercase text-distressed mb-4">
                                    What You Experience on an Island Park Guided Tour
                                </h2>
                                <p className="text-sm md:text-base text-nomad-black/80 max-w-2xl mx-auto leading-relaxed">
                                    Island Park sits inside one of the largest volcanic calderas on Earth, surrounded by over 500 miles of Caribou-Targhee National Forest trails. While self-drive renters stick to dusty, crowded valley roads, our guides take you straight into the high country.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                                <div className="bg-nomad-paper p-7 rounded-sm border border-nomad-black/15 shadow-md">
                                    <span className="font-mono text-xs text-nomad-red font-bold tracking-widest block mb-3">STOP 01 // 6,293 FT</span>
                                    <h3 className="font-heading text-2xl uppercase text-nomad-black mb-3">Island Park Basecamp Launch</h3>
                                    <p className="text-sm text-nomad-black/80 leading-relaxed">
                                        Meet right off US-20 near Mack&apos;s Inn. Get fitted with helmets, goggles, dust buffs, and crystal-clear two-way intercom headsets before rolling straight onto forest trails—no trailers, no paperwork headaches, no $2,500 deposit holds.
                                    </p>
                                </div>

                                <div className="bg-nomad-paper p-7 rounded-sm border border-nomad-black/15 shadow-md">
                                    <span className="font-mono text-xs text-nomad-red font-bold tracking-widest block mb-3">STOP 02 // 9,866 FT</span>
                                    <h3 className="font-heading text-2xl uppercase text-nomad-black mb-3">Sawtelle Peak &amp; Divide Ridges</h3>
                                    <p className="text-sm text-nomad-black/80 leading-relaxed">
                                        Climb more than 3,000 vertical feet above the valley floor through lodgepole pine corridors and wildflower meadows to sweeping three-state overlooks of Henry&apos;s Lake, the Centennial Mountains, and the distant Teton skyline.
                                    </p>
                                </div>

                                <div className="bg-nomad-paper p-7 rounded-sm border border-nomad-black/15 shadow-md">
                                    <span className="font-mono text-xs text-nomad-red font-bold tracking-widest block mb-3">STOP 03 // 8,400 FT</span>
                                    <h3 className="font-heading text-2xl uppercase text-nomad-black mb-3">The Silent Chapter &amp; Wildlife</h3>
                                    <p className="text-sm text-nomad-black/80 leading-relaxed">
                                        At a secluded backcountry overlook, we shut off the engines for 15–20 minutes of complete mountain stillness. Scan alpine meadows with provided binoculars for moose, elk, bald eagles, and occasional bears far from highway traffic.
                                    </p>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* SECTION 3: BUILT FOR FAMILIES & MULTI-GEN GROUPS */}
                <section className="py-16 bg-nomad-black text-white border-y border-white/10 relative z-10">
                    <div className="container mx-auto px-6 max-w-5xl">
                        <FadeIn>
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                                <div className="md:col-span-6 relative aspect-[4/3] w-full rounded-sm overflow-hidden border border-white/10 shadow-2xl">
                                    <Image
                                        src="/father-son-utv.jpg"
                                        alt="Multi-generational family enjoying a guided Island Park ATV tour with Nomad Yellowstone"
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-cover"
                                    />
                                </div>

                                <div className="md:col-span-6 space-y-5">
                                    <span className="font-mono text-accent text-xs tracking-widest uppercase font-bold block">
                                        Why Island Park Families Choose Guided
                                    </span>
                                    <h2 className="font-heading text-3xl md:text-4xl uppercase text-white leading-tight">
                                        Zero Driving Stress. Built for Ages 5 to 85+.
                                    </h2>
                                    <p className="text-sm md:text-base text-nomad-paper/85 leading-relaxed">
                                        Standard Island Park ATV rentals put one adult behind the wheel white-knuckling steep, rocky switchbacks while risking thousands in repair liability. With Nomad Yellowstone, <strong>everyone in your cabin group gets to be on vacation</strong>.
                                    </p>
                                    <ul className="space-y-2.5 text-sm text-nomad-paper/90">
                                        <li className="flex items-start gap-2.5"><span className="text-[#00aa6c] font-bold">✓</span><span><strong>Can-Am Commander Max XT:</strong> 100HP Rotax V-Twin, 14&quot; FOX suspension, reinforced steel roll cage, and 5 stadium seats.</span></li>
                                        <li className="flex items-start gap-2.5"><span className="text-[#00aa6c] font-bold">✓</span><span><strong>Car-Seat &amp; Senior Friendly:</strong> 4-point harnesses fit child car seats securely, with raised rear seats so nobody stares at the seat in front of them.</span></li>
                                        <li className="flex items-start gap-2.5"><span className="text-[#00aa6c] font-bold">✓</span><span><strong>WFR-Certified Local Guides:</strong> Wilderness First Responder training, bear-country safety protocols, and Garmin inReach satellite comms on every machine.</span></li>
                                    </ul>
                                    <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono">
                                        <Link href="/rental-vs-guided" className="text-accent font-bold hover:underline">
                                            Compare Rentals vs. Guided Tours →
                                        </Link>
                                        <Link href="/fleet" className="text-nomad-paper/80 hover:text-white transition-colors">
                                            See Full Can-Am Specs →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* SECTION 4: DRIVE TIMES FROM ISLAND PARK CABINS & LANDMARKS */}
                <section className="py-16 md:py-20 bg-nomad-paper/60 border-b border-nomad-black/10 relative z-10">
                    <div className="container mx-auto px-6 max-w-5xl">
                        <FadeIn>
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                                <div className="md:col-span-5 space-y-4">
                                    <span className="font-mono text-nomad-red text-xs tracking-widest uppercase font-bold block">
                                        Easy Basecamp Location
                                    </span>
                                    <h2 className="font-heading text-3xl md:text-4xl uppercase text-nomad-black text-distressed">
                                        Minutes From Your Island Park Cabin
                                    </h2>
                                    <p className="text-sm md:text-base text-nomad-black/85 leading-relaxed">
                                        Located right on US Highway 20 at <strong>4292 US Highway 20, Island Park, ID 83429</strong>, our launch basecamp is an easy paved drive from every major Island Park resort, campground, and cabin neighborhood.
                                    </p>
                                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                                        <a
                                            href="https://maps.google.com/?q=4292+US+Highway+20+Island+Park+ID+83429"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 bg-nomad-black text-white hover:bg-nomad-red transition-colors rounded-sm text-center"
                                        >
                                            Open in Google Maps ↗
                                        </a>
                                        <Link
                                            href="/things-to-do-island-park"
                                            className="font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 border border-nomad-black/25 text-nomad-black hover:border-nomad-red hover:text-nomad-red transition-colors rounded-sm text-center"
                                        >
                                            Island Park Activity Guide →
                                        </Link>
                                    </div>
                                </div>

                                <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {islandParkDriveTimes.map((item) => (
                                        <div key={item.origin} className="bg-nomad-paper p-4 border border-nomad-black/15 rounded-sm shadow-sm flex justify-between items-center gap-3">
                                            <div>
                                                <p className="font-heading text-base uppercase text-nomad-black leading-tight">{item.origin}</p>
                                                <p className="font-mono text-[11px] text-nomad-black/60">{item.detail}</p>
                                            </div>
                                            <span className="font-mono text-sm font-bold text-nomad-red whitespace-nowrap">{item.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* PRICING */}
                <PricingSection />

                {/* REVIEWS */}
                <ReviewsDossier />

                {/* FAQ */}
                <section className="py-24 bg-transparent relative z-10 w-full">
                    <div className="container mx-auto px-4 max-w-5xl">
                        <FadeIn>
                            <h2 className="font-heading text-4xl text-nomad-black text-center uppercase mb-2 text-distressed drop-shadow-sm">
                                Island Park ATV Tours FAQ
                            </h2>
                            <p className="font-mono text-sm text-nomad-red font-bold tracking-widest text-center uppercase mb-12 drop-shadow-sm">
                                // Local Tour Logistics &amp; Booking Info
                            </p>
                            <AccordionFAQ items={islandParkFaqData} defaultOpenIndex={0} />
                            <div className="mt-10 text-center flex flex-wrap justify-center gap-6 text-xs font-mono">
                                <Link href="/west-yellowstone-atv-tours" className="text-nomad-red font-bold hover:underline">
                                    Staying in West Yellowstone? View 20-Min Guide →
                                </Link>
                                <Link href="/trip-prep" className="text-nomad-black/80 hover:text-nomad-red font-bold transition-colors">
                                    What to Wear &amp; Trip Prep →
                                </Link>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="py-24 relative flex items-center justify-center overflow-hidden z-10 border-t border-[rgba(0,0,0,0.1)] bg-nomad-black text-white">
                    <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
                        <FadeIn>
                            <span className="font-mono text-accent text-xs tracking-[0.2em] font-bold uppercase block mb-3">
                                2027 Season Opens May 15 · 15% Early Bird Discount
                            </span>
                            <h2 className="font-heading text-5xl md:text-7xl text-white uppercase mb-6 text-distressed">
                                Book Your Island Park<br />ATV Tour
                            </h2>
                            <p className="text-nomad-paper/80 text-sm sm:text-base max-w-xl mx-auto mb-8 font-light">
                                Small-group passenger-only departures fill quickly during June–September. Reserve direct with free cancellation up to 24 hours before departure.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link href="/booking" className="btn-primary px-10 py-5 text-base font-bold shadow-2xl">
                                    CHECK 2027 AVAILABILITY (15% OFF) →
                                </Link>
                                <a
                                    href="tel:+12087452088"
                                    className="font-mono text-sm font-bold text-white hover:text-accent transition-colors flex items-center gap-2 border border-white/20 px-8 py-5 rounded-sm hover:border-accent"
                                >
                                    CALL (208) 745-2088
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
