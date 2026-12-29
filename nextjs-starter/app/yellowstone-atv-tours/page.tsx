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
    title: "Yellowstone ATV Tours | Guided Backcountry UTV Tours",
    description: "Book a guided, passenger-only Yellowstone ATV tour 20 min from West Yellowstone. Reach 10,000-ft Continental Divide peaks. Ages 5+, zero damage deposit.",
    robots: { index: true, follow: true },
    alternates: { canonical: 'https://nomadyellowstone.com/yellowstone-atv-tours' },
    openGraph: {
        title: "Yellowstone ATV Tours | Guided Backcountry UTV Tours",
        description: "Guided, passenger-only Yellowstone backcountry ATV tours 20 min from the West Entrance. Climb to 10,000-ft Continental Divide peaks. Ages 5+, zero damage deposit.",
        url: 'https://nomadyellowstone.com/yellowstone-atv-tours',
        images: [{ url: '/atv_action.png', width: 1200, height: 630, alt: 'Yellowstone backcountry ATV tours along the Continental Divide with Nomad Yellowstone' }],
    },
    twitter: {
        card: 'summary_large_image' as const,
        title: "Yellowstone ATV Tours | Guided Backcountry UTV Tours",
        description: "Guided, passenger-only Yellowstone backcountry ATV tours 20 min from the West Entrance. Ages 5+, zero damage deposit.",
        images: ['/atv_action.png'],
    },
};

const yellowstoneFaqData = [
    {
        question: "Can you ride ATVs inside Yellowstone National Park?",
        answer: "No. Federal National Park Service rules prohibit off-road vehicles and ATVs on all roads and trails inside Yellowstone National Park boundaries. All legal Yellowstone-area ATV riding takes place in the surrounding Caribou-Targhee National Forest, where our guided tours operate just 20 minutes from the West Entrance."
    },
    {
        question: "How close are Nomad Yellowstone tours to Yellowstone's West Entrance?",
        answer: "Our Island Park base camp (4292 US Highway 20) is an easy, paved 20-minute drive south of West Yellowstone and the West Entrance to Yellowstone National Park. It fits effortlessly into a morning or evening alongside Old Faithful and Grand Prismatic Spring."
    },
    {
        question: "What will we see on a Yellowstone backcountry ATV tour?",
        answer: "You leave the crowded paved park loops behind and ascend up to 10,000-foot peaks along the Continental Divide. Expect panoramic three-state views of the Yellowstone Caldera rim and Teton Range, wildflower alpine meadows, our signature engine-off Silent Chapter stop, and wildlife habitat frequented by moose, elk, bald eagles, and bears."
    },
    {
        question: "Do I have to drive the ATV or pay a damage deposit?",
        answer: "No. Nomad Yellowstone is 100% guided and passenger-only. Our certified backcountry guides pilot every Can-Am Commander Max XT vehicle, so you have zero vehicle liability, $0 security deposit, and no off-road experience required."
    },
    {
        question: "Can we visit Yellowstone National Park and do an ATV tour on the same day?",
        answer: "Yes — most guests do both. Our tours run 2.5 to 3 hours. Take a 9:00 AM Morning Tour and enter Yellowstone after lunchtime when entrance-gate lines thin out, or tour the geyser basins early and finish your day on our 6:00 PM Sunset Tour."
    },
    {
        question: "What ages can ride, and what gear is provided?",
        answer: "Passengers ages 5 to 85+ are welcome (child car seats fit securely in our 4-point harness system). We supply helmets, goggles, dust buffs, binoculars, and active two-way intercom headsets so you can hear your guide clearly throughout the tour."
    }
];

const parkVsBackcountryRows = [
    {
        aspect: "Crowd Density",
        parkLoop: "Heavy summer traffic, bison jams, and packed boardwalk parking lots.",
        backcountry: "Wide-open Caribou-Targhee National Forest ridges with virtually zero traffic."
    },
    {
        aspect: "Elevation & Views",
        parkLoop: "Mostly valley-floor paved roads viewed through car or tour-bus glass.",
        backcountry: "Open-air climbs to 9,866-ft Continental Divide overlooks spanning 3 states."
    },
    {
        aspect: "Wildlife & Nature",
        parkLoop: "Roadside pullouts crowded with dozens of vehicles and cameras.",
        backcountry: "Remote alpine meadows plus our engine-off Silent Chapter stillness stop."
    },
    {
        aspect: "Group Size & Guide",
        parkLoop: "40+ stranger bus tours or navigating park traffic yourself.",
        backcountry: "Intimate 5-seat Can-Am Commander with a dedicated WFR-certified local driver."
    },
    {
        aspect: "Time Commitment",
        parkLoop: "Full 8–10 hour loop days with 45–90 min summer gate queues.",
        backcountry: "Half-day (2.5–3 hrs) — pairs easily with Old Faithful on the same day."
    },
];

export default function YellowstoneAtvTours() {
    const touristTripSchema = {
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        "name": "Yellowstone Backcountry Guided ATV Tour",
        "description": "A 2.5–3 hour guided passenger-only ATV tour through the Greater Yellowstone Ecosystem backcountry, 20 minutes from the West Yellowstone entrance. Certified guides drive Can-Am Commander Max XT side-by-sides to 10,000-ft Continental Divide viewpoints. Family-friendly, ages 5+, zero damage deposit.",
        "image": "https://nomadyellowstone.com/atv_action.png",
        "url": "https://nomadyellowstone.com/yellowstone-atv-tours",
        "touristType": ["Family", "Adventure", "Seniors", "First-time off-road", "Yellowstone National Park Visitors"],
        "itinerary": {
            "@type": "Place",
            "name": "Greater Yellowstone Backcountry & Continental Divide (20 min from West Entrance)",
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
            <JsonLd data={buildBreadcrumbList([{ name: 'Yellowstone ATV Tours', url: 'https://nomadyellowstone.com/yellowstone-atv-tours' }])} />
            <JsonLd data={buildFAQPage(yellowstoneFaqData)} />
            <JsonLd data={signatureTourProduct} />
            <GlobalHeader />

            <main className="flex-grow flex flex-col relative w-full pt-20 md:pt-32">
                {/* HERO */}
                <section className="relative w-full py-12 md:py-20 flex flex-col items-center overflow-hidden bg-transparent z-10">
                    <div className="w-full text-center mb-8 z-20 relative px-4 max-w-4xl mx-auto">
                        <FadeIn>
                            <div className="flex flex-col items-center justify-center">
                                <span className="font-mono text-nomad-red text-xs md:text-sm tracking-[0.2em] mb-3 block font-bold uppercase drop-shadow-sm">
                                    Greater Yellowstone Ecosystem · 20 Min From West Entrance
                                </span>
                                <h1 className="font-heading text-5xl md:text-7xl lg:text-[5.5rem] text-nomad-black uppercase leading-[0.88] tracking-tight mb-4 text-distressed drop-shadow-md">
                                    YELLOWSTONE<br />
                                    <span className="text-nomad-red font-light">ATV TOURS</span>
                                </h1>
                                <p className="font-heading text-lg sm:text-xl md:text-2xl text-nomad-black/85 uppercase tracking-wide mb-4">
                                    Guided Backcountry UTV Expeditions · Passenger-Only · Ages 5+
                                </p>
                                <p className="text-sm md:text-base lg:text-lg text-nomad-black/90 max-w-2xl mx-auto leading-relaxed mb-8 font-medium">
                                    99% of Yellowstone visitors never leave the paved highway loops. Climb into a custom Can-Am Commander Max XT while our certified guides pilot you up to 10,000-foot Continental Divide summits bordering Yellowstone National Park — zero driving stress and zero vehicle liability.
                                </p>

                                {/* Hero Dual CTAs */}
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
                                    <span>Passenger-Only (We Drive)</span>
                                    <span className="text-nomad-red">·</span>
                                    <span>Zero Damage Deposit</span>
                                    <span className="text-nomad-red">·</span>
                                    <span>USFS Permitted &amp; Insured</span>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    <div className="relative w-full h-[35vh] md:h-[50vh] flex flex-col max-w-5xl mx-auto p-4 md:px-6">
                        <div className="relative w-full h-full bg-nomad-black rounded-sm overflow-hidden shadow-2xl border border-white/10">
                            <Image
                                src="/atv_action.png"
                                alt="Guided Yellowstone backcountry ATV tour climbing toward the Continental Divide"
                                fill
                                className="object-cover"
                                priority
                                sizes="(max-width: 768px) 100vw, 1024px"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />
                            <div className="absolute bottom-4 left-4 z-20 bg-nomad-black/80 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-sm font-mono text-[11px] text-white tracking-widest uppercase">
                                Greater Yellowstone Backcountry // 10,000-Ft Peaks
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 2: THE #1 QUESTION — WHERE YOU CAN LEGALLY RIDE ATVS NEAR YELLOWSTONE */}
                <section className="py-16 md:py-20 bg-transparent relative z-10">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <FadeIn>
                            <span className="font-mono text-nomad-red text-xs md:text-sm tracking-[0.2em] font-bold uppercase block mb-2 text-center md:text-left">
                                Know Before You Go
                            </span>
                            <h2 className="font-heading text-3xl sm:text-4xl text-nomad-black uppercase mb-6 text-distressed text-center md:text-left">
                                Where Legal Yellowstone ATV Tours Actually Operate
                            </h2>
                            <div className="bg-nomad-paper shadow-xl p-8 border-l-4 border-nomad-red text-nomad-black font-medium leading-relaxed space-y-4 text-sm md:text-base">
                                <p>
                                    Because <strong>off-road vehicles are prohibited inside Yellowstone National Park boundaries</strong>, the true Yellowstone ATV experience happens immediately outside the West Entrance in the contiguous <strong>Caribou-Targhee National Forest</strong>.
                                </p>
                                <p>
                                    Departing from our Island Park, Idaho base camp (20 minutes south of West Yellowstone along paved US Highway 20), Nomad Yellowstone takes you directly into the same Greater Yellowstone Ecosystem — sharing the same wildlife corridors, volcanic caldera geology, and Continental Divide ridges, without a single paved road or tour bus in sight.
                                </p>
                                <p>
                                    Every expedition is <strong>100% passenger-only and guide-driven</strong> in custom 5-seat Can-Am Commander Max XT side-by-sides. You get all the thrill of backcountry exploration with none of the rental damage deposits, trail navigation stress, or age barriers.
                                </p>
                            </div>

                            <div className="mt-6 p-4 bg-nomad-paper/60 border border-nomad-black/10 rounded-sm flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono">
                                <Link href="/intel/ride-atv-in-yellowstone-national-park" className="text-nomad-red font-bold hover:underline">
                                    Full Rules: Can You Ride ATVs in Yellowstone? →
                                </Link>
                                <Link href="/rental-vs-guided" className="text-nomad-black hover:text-nomad-red font-bold transition-colors">
                                    Compare ATV Rentals vs. Guided Tours →
                                </Link>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* SECTION 3: PAVED PARK LOOPS VS BACKCOUNTRY ATV COMPARISON */}
                <section className="py-16 md:py-24 bg-nomad-black text-white border-y border-white/10 relative z-10">
                    <div className="container mx-auto px-6 max-w-5xl">
                        <FadeIn>
                            <div className="text-center mb-12">
                                <span className="font-mono text-accent text-xs md:text-sm tracking-[0.2em] font-bold uppercase block mb-2">
                                    Why Travelers Add a Half-Day Backcountry Tour
                                </span>
                                <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-white uppercase">
                                    Yellowstone Highway Loops vs. Nomad Backcountry
                                </h2>
                            </div>

                            <div className="overflow-x-auto border border-white/10 rounded-sm">
                                <table className="w-full text-left border-collapse text-sm">
                                    <thead>
                                        <tr className="bg-white/5 border-b border-white/10 font-mono text-xs uppercase tracking-wider">
                                            <th className="p-4 text-nomad-paper/70">Experience</th>
                                            <th className="p-4 text-nomad-paper/70">Inside Park (Paved Loops)</th>
                                            <th className="p-4 text-accent">Nomad Backcountry ATV Tour</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/10">
                                        {parkVsBackcountryRows.map((row) => (
                                            <tr key={row.aspect} className="hover:bg-white/[0.02]">
                                                <td className="p-4 font-heading uppercase text-base text-white whitespace-nowrap">{row.aspect}</td>
                                                <td className="p-4 text-nomad-paper/70 leading-relaxed">{row.parkLoop}</td>
                                                <td className="p-4 text-white font-medium leading-relaxed">{row.backcountry}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* SECTION 4: PAIR WITH YOUR YELLOWSTONE ITINERARY */}
                <section className="py-16 md:py-20 bg-nomad-paper/60 border-b border-nomad-black/10 relative z-10">
                    <div className="container mx-auto px-6 max-w-5xl">
                        <FadeIn>
                            <div className="text-center mb-12">
                                <span className="font-mono text-nomad-red text-xs tracking-widest uppercase font-bold block mb-2">
                                    Zero Park Time Wasted
                                </span>
                                <h2 className="font-heading text-3xl md:text-4xl uppercase text-nomad-black text-distressed">
                                    Two Easy Ways to Fit an ATV Tour Into Your Yellowstone Trip
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-nomad-paper p-7 rounded-sm border border-nomad-black/15 shadow-md space-y-3">
                                    <span className="font-mono text-xs text-nomad-red font-bold uppercase tracking-widest">Option A // Beat the Gate Lines</span>
                                    <h3 className="font-heading text-2xl uppercase text-nomad-black">Morning Backcountry + Afternoon Geysers</h3>
                                    <p className="text-sm text-nomad-black/80 leading-relaxed">
                                        Take our <strong>9:00 AM Morning Tour</strong> while West Entrance car lines peak. Wrap up by 11:45 AM, grab lunch in West Yellowstone, and roll into the park after 1:30 PM when queues drop to explore Grand Prismatic Spring and Old Faithful in golden afternoon light.
                                    </p>
                                </div>

                                <div className="bg-nomad-paper p-7 rounded-sm border border-nomad-black/15 shadow-md space-y-3">
                                    <span className="font-mono text-xs text-nomad-red font-bold uppercase tracking-widest">Option B // Sunset Finale</span>
                                    <h3 className="font-heading text-2xl uppercase text-nomad-black">Early Park Loop + 6:00 PM Sunset Tour</h3>
                                    <p className="text-sm text-nomad-black/80 leading-relaxed">
                                        Enter Yellowstone at sunrise to see Madison, Norris, and Canyon before crowds build. Exit mid-afternoon and trade steering-wheel fatigue for our <strong>6:00 PM Sunset Tour</strong> — climbing to Continental Divide overlooks during prime wildlife and photography hours.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 text-center flex flex-wrap justify-center gap-6 text-xs font-mono">
                                <Link href="/west-yellowstone-atv-tours" className="text-nomad-red font-bold hover:underline">
                                    Staying in West Yellowstone? See Logistics →
                                </Link>
                                <Link href="/intel/best-yellowstone-itinerary-3-days" className="text-nomad-black/80 hover:text-nomad-red font-bold transition-colors">
                                    Read Our 3-Day Yellowstone Itinerary →
                                </Link>
                                <Link href="/island-park-atv-tours" className="text-nomad-black/80 hover:text-nomad-red font-bold transition-colors">
                                    Staying in Island Park? Local Guide →
                                </Link>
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
                                Yellowstone ATV Tours FAQ
                            </h2>
                            <p className="font-mono text-sm text-nomad-red font-bold tracking-widest text-center uppercase mb-12 drop-shadow-sm">
                                // Rules, Logistics &amp; Safety
                            </p>
                            <AccordionFAQ items={yellowstoneFaqData} defaultOpenIndex={0} />
                        </FadeIn>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="py-24 relative flex items-center justify-center overflow-hidden z-10 border-t border-[rgba(0,0,0,0.1)] bg-nomad-black text-white">
                    <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
                        <FadeIn>
                            <span className="font-mono text-accent text-xs tracking-[0.2em] font-bold uppercase block mb-3">
                                2027 Season Opens May 15 · Automatic 15% Early Bird Savings
                            </span>
                            <h2 className="font-heading text-5xl md:text-7xl text-white uppercase mb-6 text-distressed">
                                Book Your Yellowstone<br />Backcountry Tour
                            </h2>
                            <p className="text-nomad-paper/80 text-sm sm:text-base max-w-xl mx-auto mb-8 font-light">
                                Experience the wild side of the Greater Yellowstone Ecosystem without driving, deposits, or tour buses. Free cancellation up to 24 hours before departure.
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
