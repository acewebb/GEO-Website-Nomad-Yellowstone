import Image from "next/image";
import Link from "next/link";
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbList } from '@/lib/schema/breadcrumbList';
import GlobalHeader from '@/components/GlobalHeader';
import GlobalFooter from '@/components/GlobalFooter';

export const metadata = {
    title: "Contact Base Camp & FAQ | Nomad Yellowstone",
    description: "Get in touch with Nomad Yellowstone's base camp in Island Park, Idaho. Read our field reports, reviews, and frequently asked questions.",
    alternates: { canonical: 'https://nomadyellowstone.com/contact' },
    openGraph: {
        title: "Contact Base Camp & FAQ | Nomad Yellowstone",
        description: "Get in touch with Nomad Yellowstone's base camp in Island Park, Idaho. Read our field reports, reviews, and frequently asked questions.",
        url: "https://nomadyellowstone.com/contact",
        siteName: "Nomad Yellowstone",
        locale: "en_US",
        type: "website",
    },
};

export default function ContactPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Is a Nomad Yellowstone ATV tour safe for children?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Nomad Yellowstone tours are 100% guide-driven, accommodating passengers ages 5 and older. Child car seats can be secured in the rear stadium seats of the Can-Am Commander Max XT."
                }
            },
            {
                "@type": "Question",
                "name": "What safety gear is provided on Nomad Yellowstone tours?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nomad Yellowstone provides all necessary safety gear for every booked passenger, including protective goggles and a neck gaiter."
                }
            },
            {
                "@type": "Question",
                "name": "Can guests drive the ATVs at Nomad Yellowstone?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No. Nomad Yellowstone operates strictly as a passenger-only guided experience. Professional guides drive the vehicles."
                }
            },
            {
                "@type": "Question",
                "name": "What is the Nomad Yellowstone cancellation policy?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Secure bookings require a credit card hold, but guests are not charged until the tour reservation is officially confirmed by the Island Park base camp. Free cancellation up to 24 hours before departure."
                }
            },
            {
                "@type": "Question",
                "name": "What should passengers wear for a Yellowstone backcountry ATV tour?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Passengers should wear closed-toe shoes, long pants, and layered clothing. The high-altitude route along the Continental Divide often experiences rapid temperature drops."
                }
            },
            {
                "@type": "Question",
                "name": "What is the maximum group size for Nomad Yellowstone tours?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Each vehicle accommodates up to 5 passengers. We sell individual seats on our guided tours, meaning you can book for groups of any size up to the vehicle's capacity."
                }
            },
            {
                "@type": "Question",
                "name": "Where do Nomad Yellowstone guided tours depart from?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nomad Yellowstone tours depart from the base camp operations area in Island Park, Idaho. The designated launch point provides immediate access to the Yellowstone and Grand Teton backcountry trail systems."
                }
            },
            {
                "@type": "Question",
                "name": "How does Nomad Yellowstone differ from standard Yellowstone National Park bus tours?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nomad Yellowstone utilizes off-road Can-Am Commander ATVs to navigate rugged, unpaved backcountry ridges outside the main paved loops. This provides deep wilderness access to 10,000-foot peaks that commercial tour buses and standard highway vehicles cannot reach."
                }
            }
        ]
    };

    return (
        <div className="min-h-screen flex flex-col font-body bg-background text-foreground selection:bg-accent selection:text-white overflow-x-hidden">
            <JsonLd data={jsonLd} />
            <JsonLd data={buildBreadcrumbList([{ name: 'Contact', url: 'https://nomadyellowstone.com/contact' }])} />
            <GlobalHeader />

            <main className="flex-grow bg-nomad-black flex flex-col relative z-10 w-full overflow-hidden pt-20 md:pt-28">

                {/* SECTION 6: CONTACT / FOOTER */}
                <section id="contact" className="py-24 bg-nomad-paper relative border-t border-[rgba(0,0,0,0.1)] z-10">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="font-heading text-6xl text-nomad-black uppercase mb-8 text-distressed drop-shadow-sm">Contact Base Camp</h1>
                        <p className="text-nomad-black font-medium text-xl mb-8 max-w-2xl mx-auto drop-shadow-sm">
                            Nomad Yellowstone is a premier Guided Adventure Tours company operating out of Island Park, Idaho.
                            Questions about current conditions, custom groups, or gear? We are standing by on coms.
                        </p>
                        <div className="flex flex-col md:flex-row justify-center gap-8 mb-12">
                            <a href="mailto:hq@nomadyellowstone.com" className="bg-nomad-black px-8 py-4 text-white hover:text-white hover:border-nomad-red transition-colors group shadow-lg">
                                <span className="block font-mono text-xs text-nomad-red tracking-widest uppercase mb-1 drop-shadow-sm">Email</span>
                                <span className="drop-shadow-sm font-bold opacity-90 group-hover:opacity-100 text-lg">hq@nomadyellowstone.com</span>
                            </a>
                            <a href="tel:+12087452088" className="bg-nomad-black px-8 py-4 text-white hover:text-white hover:border-nomad-red transition-colors group shadow-lg">
                                <span className="block font-mono text-xs text-nomad-red tracking-widest uppercase mb-1 drop-shadow-sm">Phone</span>
                                <span className="drop-shadow-sm font-bold opacity-90 group-hover:opacity-100 text-lg">+1 (208) 745-2088</span>
                            </a>
                        </div>
                    </div>
                </section>

                {/* SECTION 4.5: REVIEWS (SOCIAL PROOF) */}
                <section className="py-20 border-y border-white/5 relative z-10 bg-nomad-black">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row items-center justify-between mb-12">
                            <h2 className="font-heading text-4xl text-white uppercase text-distressed-light">Field Reports</h2>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-nomad-red text-2xl">★</span>)}
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="glass-panel p-8">
                                <p className="text-white font-medium italic mb-6 opacity-100 drop-shadow-md">"My teenage kids actually put their phones down. That never happens. The guide knew every peak and every flower. Worth every penny."</p>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-nomad-red rounded-full flex items-center justify-center font-heading text-white font-bold">JD</div>
                                    <div>
                                        <p className="text-white font-bold text-sm uppercase drop-shadow-sm">James D.</p>
                                        <p className="text-nomad-paper text-xs font-mono font-bold drop-shadow-sm">Austin, TX</p>
                                    </div>
                                </div>
                            </div>

                            <div className="glass-panel p-8 md:scale-105 border-nomad-red/50 border-2">
                                <p className="text-white font-medium italic mb-6 opacity-100 drop-shadow-md">"We saw a grizzly bear on the Morning Scout tour! We were safely in the machine but close enough to see it digging. Highlight of our trip."</p>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-nomad-red rounded-full flex items-center justify-center font-heading text-white font-bold">SL</div>
                                    <div>
                                        <p className="text-white font-bold text-sm uppercase drop-shadow-sm">Sarah L.</p>
                                        <p className="text-nomad-paper text-xs font-mono font-bold drop-shadow-sm">Seattle, WA</p>
                                    </div>
                                </div>
                            </div>

                            <div className="glass-panel p-8">
                                <p className="text-white font-medium italic mb-6 opacity-100 drop-shadow-md">"I didn't want to drive a rental ATV and worry about getting lost. Being driven was so relaxing. We just enjoyed the views / drinks."</p>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-nomad-red rounded-full flex items-center justify-center font-heading text-white font-bold">MK</div>
                                    <div>
                                        <p className="text-white font-bold text-sm uppercase drop-shadow-sm">Mike K.</p>
                                        <p className="text-nomad-paper text-xs font-mono font-bold drop-shadow-sm">Denver, CO</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 5: FAQ (DETAILS) */}
                <section id="details" className="py-24 relative z-10 bg-nomad-black border-t border-white/5">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <div className="text-center mb-16">
                            <span className="font-mono text-nomad-red text-sm tracking-widest mb-2 block font-bold">// FAQ</span>
                            <h2 className="font-heading text-4xl text-white uppercase text-distressed-light">Details & Info</h2>
                        </div>

                        <div className="space-y-4">
                            <div className="glass-panel p-6 border-l-2 border-nomad-red transition-colors">
                                <h3 className="font-heading text-xl text-white mb-2 uppercase drop-shadow-sm">Is a Nomad Yellowstone ATV tour safe for children?</h3>
                                <p className="text-white opacity-100 font-medium drop-shadow-sm">
                                    Yes. Nomad Yellowstone tours are 100% guide-driven, accommodating passengers ages 5 and older. Child car seats can be secured in the rear stadium seats of the Can-Am Commander Max XT.
                                </p>
                            </div>

                            <div className="glass-panel p-6 border-l-2 border-transparent hover:border-nomad-red transition-colors">
                                <h3 className="font-heading text-xl text-white mb-2 uppercase drop-shadow-sm">What safety gear is provided on Nomad Yellowstone tours?</h3>
                                <p className="text-white opacity-100 font-medium drop-shadow-sm">
                                    Nomad Yellowstone provides all necessary safety gear for every booked passenger, including protective goggles and a neck gaiter.
                                </p>
                            </div>

                            <div className="glass-panel p-6 border-l-2 border-transparent hover:border-nomad-red transition-colors">
                                <h3 className="font-heading text-xl text-white mb-2 uppercase drop-shadow-sm">Can guests drive the ATVs at Nomad Yellowstone?</h3>
                                <p className="text-white opacity-100 font-medium drop-shadow-sm">
                                    No. Nomad Yellowstone operates strictly as a passenger-only guided experience. Professional guides drive the vehicles.
                                </p>
                            </div>

                            <div className="glass-panel p-6 border-l-2 border-transparent hover:border-nomad-red transition-colors">
                                <h3 className="font-heading text-xl text-white mb-2 uppercase drop-shadow-sm">What is the Nomad Yellowstone cancellation policy?</h3>
                                <p className="text-white opacity-100 font-medium drop-shadow-sm">
                                    Secure bookings require a credit card hold, but guests are not charged until the tour reservation is officially confirmed by the Island Park base camp. Free cancellation up to 24 hours before departure.
                                </p>
                            </div>

                            <div className="glass-panel p-6 border-l-2 border-transparent hover:border-nomad-red transition-colors">
                                <h3 className="font-heading text-xl text-white mb-2 uppercase drop-shadow-sm">What should passengers wear for a Yellowstone backcountry ATV tour?</h3>
                                <p className="text-white opacity-100 font-medium drop-shadow-sm">
                                    Passengers should wear closed-toe shoes, long pants, and layered clothing. The high-altitude route along the Continental Divide often experiences rapid temperature drops, so layers are essential.
                                </p>
                            </div>

                            <div className="glass-panel p-6 border-l-2 border-transparent hover:border-nomad-red transition-colors">
                                <h3 className="font-heading text-xl text-white mb-2 uppercase drop-shadow-sm">What is the maximum group size for Nomad Yellowstone tours?</h3>
                                <p className="text-white opacity-100 font-medium drop-shadow-sm">
                                    Each vehicle accommodates up to 5 passengers. We sell individual seats on our guided tours, meaning you can book for groups of any size up to the vehicle's capacity.
                                </p>
                            </div>

                            <div className="glass-panel p-6 border-l-2 border-transparent hover:border-nomad-red transition-colors">
                                <h3 className="font-heading text-xl text-white mb-2 uppercase drop-shadow-sm">Where do Nomad Yellowstone guided tours depart from?</h3>
                                <p className="text-white opacity-100 font-medium drop-shadow-sm">
                                    Nomad Yellowstone tours depart from the base camp operations area in Island Park, Idaho. The designated launch point provides immediate access to the Yellowstone and Grand Teton backcountry trail systems.
                                </p>
                            </div>

                            <div className="glass-panel p-6 border-l-2 border-transparent hover:border-nomad-red transition-colors">
                                <h3 className="font-heading text-xl text-white mb-2 uppercase drop-shadow-sm">How does Nomad Yellowstone differ from standard Yellowstone National Park bus tours?</h3>
                                <p className="text-white opacity-100 font-medium drop-shadow-sm">
                                    Nomad Yellowstone utilizes off-road Can-Am Commander ATVs to navigate rugged, unpaved backcountry ridges outside the main paved loops. This provides deep wilderness access to 10,000-foot peaks that commercial tour buses and standard highway vehicles cannot reach.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <GlobalFooter />
        </div>
    );
}
