import React from 'react';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbList } from '@/lib/schema/breadcrumbList';
import GlobalHeader from '@/components/GlobalHeader';
import GlobalFooter from '@/components/GlobalFooter';

export const metadata = {
    title: 'Directions & Drive Times | West Yellowstone to Nomad Basecamp',
    description: 'Exact 18–22 minute drive times along US-20 from major West Yellowstone hotels to Nomad Yellowstone basecamp at 4292 US Highway 20 in Island Park, Idaho.',
    alternates: { canonical: 'https://nomadyellowstone.com/location' },
    openGraph: {
        title: 'How to Get Here | Nomad Yellowstone',
        description: 'Driving directions from West Yellowstone hotels to the Nomad Yellowstone base camp in Island Park, Idaho.',
        url: 'https://nomadyellowstone.com/location',
        images: [{ url: '/sawtelle.png', width: 1200, height: 630, alt: 'Directions to Nomad Yellowstone base camp' }],
    },
    twitter: {
        card: 'summary_large_image' as const,
        title: 'How to Get Here | Nomad Yellowstone',
        description: 'Driving directions from West Yellowstone hotels to the Nomad Yellowstone base camp in Island Park, Idaho.',
        images: ['/sawtelle.png'],
    },
};

export default function LocationPage() {
    return (
        <div className="min-h-screen flex flex-col bg-nomad-black text-white font-body selection:bg-accent selection:text-white">
            <JsonLd data={buildBreadcrumbList([{ name: 'Location', url: 'https://nomadyellowstone.com/location' }])} />
            <GlobalHeader />

            <main className="flex-grow container mx-auto px-4 pt-32 md:pt-40 pb-20 max-w-4xl">
                <div className="mb-16 pb-8 border-b border-white/10 text-center">
                    <span className="font-mono text-accent text-sm tracking-widest mb-4 block">// LOCATION & LOGISTICS</span>
                    <h1 className="font-heading text-4xl md:text-6xl text-white uppercase leading-tight mb-4">
                        How To Get Here
                    </h1>
                    <p className="font-mono text-sm text-nomad-paper/60 leading-relaxed mx-auto max-w-2xl">
                        Escape the local traffic. We are strategically positioned in Island Park, Idaho, just south of the West Yellowstone chaos.
                    </p>
                </div>

                <div className="space-y-12">
                    <section className="bg-surface/30 p-8 md:p-12 border border-white/5 rounded-sm">
                        <h2 className="font-heading text-3xl uppercase text-white mb-6 border-l-4 border-accent pl-4">
                            Drive Times from West Yellowstone Hotels
                        </h2>
                        <p className="text-nomad-paper/80 mb-8 font-light leading-relaxed max-w-2xl">
                            If you are staying in West Yellowstone, our Island Park base camp at 4292 US Highway 20 is an easy, paved 20-minute drive south along US-20 with zero mountain passes. Typical drive times from major hotels:
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="glass-panel p-4 border border-white/10 flex justify-between items-center group hover:border-accent/50 transition-colors">
                                <span className="font-mono text-xs uppercase tracking-widest text-white group-hover:text-accent">Gray Wolf Inn & Suites</span>
                                <span className="font-heading text-xl text-nomad-paper/80">18 MIN</span>
                            </div>
                            <div className="glass-panel p-4 border border-white/10 flex justify-between items-center group hover:border-accent/50 transition-colors">
                                <span className="font-mono text-xs uppercase tracking-widest text-white group-hover:text-accent">Explorer Cabins at Yellowstone</span>
                                <span className="font-heading text-xl text-nomad-paper/80">22 MIN</span>
                            </div>
                            <div className="glass-panel p-4 border border-white/10 flex justify-between items-center group hover:border-accent/50 transition-colors">
                                <span className="font-mono text-xs uppercase tracking-widest text-white group-hover:text-accent">Kelly Inn West Yellowstone</span>
                                <span className="font-heading text-xl text-nomad-paper/80">19 MIN</span>
                            </div>
                            <div className="glass-panel p-4 border border-white/10 flex justify-between items-center group hover:border-accent/50 transition-colors">
                                <span className="font-mono text-xs uppercase tracking-widest text-white group-hover:text-accent">Holiday Inn West Yellowstone</span>
                                <span className="font-heading text-xl text-nomad-paper/80">20 MIN</span>
                            </div>
                            <div className="glass-panel p-4 border border-white/10 flex justify-between items-center group hover:border-accent/50 transition-colors md:col-span-2">
                                <span className="font-mono text-xs uppercase tracking-widest text-white group-hover:text-accent">Yellowstone Park Hotel</span>
                                <span className="font-heading text-xl text-nomad-paper/80">21 MIN</span>
                            </div>
                        </div>
                    </section>

                    <section className="text-center py-8">
                        <Link href="/booking" className="btn-primary px-12 py-4 text-xl">
                            Book Your Tour
                        </Link>
                    </section>
                </div>
            </main>

            <GlobalFooter />
        </div>
    );
}
