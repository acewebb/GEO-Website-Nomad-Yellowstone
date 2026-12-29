import React, { Suspense } from 'react';
import Link from 'next/link';
import BookingForm from '@/components/BookingForm';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbList } from '@/lib/schema/breadcrumbList';
import GlobalHeader from '@/components/GlobalHeader';
import GlobalFooter from '@/components/GlobalFooter';

export default function Booking() {
    return (
        <div className="min-h-screen flex flex-col font-body bg-nomad-black text-white selection:bg-accent selection:text-white">
            <JsonLd data={buildBreadcrumbList([{ name: 'Book a Tour', url: 'https://nomadyellowstone.com/booking' }])} />
            <GlobalHeader />

            <main className="flex-grow container mx-auto px-4 pt-32 md:pt-40 pb-16 flex flex-col items-center">
                {/* Static SEO content — server-rendered, visible to Google */}
                <div className="max-w-5xl w-full mb-12">
                    <h1 className="font-heading text-4xl md:text-5xl text-white uppercase leading-none mb-6">
                        Book a Guided ATV Tour Near Yellowstone
                    </h1>
                    <p className="text-nomad-paper/80 text-sm md:text-base font-light border-l-2 border-accent/20 pl-4 max-w-2xl leading-relaxed">
                        <strong>You ride, we drive.</strong> Professional guides pilot our ATVs through Island Park&apos;s backcountry — exactly 20 minutes from West Yellowstone. All tours are 2.5–3 hours and include safety gear and headsets. Zero vehicle liability, ages 5+. Prefer to book or ask questions by phone? Call <a href="tel:+12087452088" className="text-accent hover:underline font-bold font-mono">(208) 745-2088</a>.
                    </p>

                    {/* 2026 Closed & 2027 15% Off Banner */}
                    <div className="mt-6 p-4 md:p-5 bg-surface/40 border border-nomad-red/50 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-nomad-red animate-pulse mt-1 flex-shrink-0" />
                            <div>
                                <p className="font-mono text-xs font-bold uppercase tracking-wider text-nomad-red mb-1">
                                    2026 Season Concluded • Now Booking for Summer 2027
                                </p>
                                <p className="text-xs md:text-sm text-nomad-paper/90">
                                    2026 tour operations are now closed for the season. All 2027 reservations (May 15 – Oct 31, 2027) receive an <strong>automatic 15% early bird discount</strong> applied in the booking calculator below.
                                </p>
                            </div>
                        </div>
                        <span className="self-end sm:self-center bg-nomad-red text-white text-[11px] font-mono font-bold uppercase tracking-widest px-3 py-1.5 rounded-sm whitespace-nowrap">
                            15% OFF 2027
                        </span>
                    </div>

                    {/* Trust badge — server-rendered social proof (Fix 6 bonus) */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-6 py-4 border-y border-white/10">
                        <div className="flex items-center gap-2">
                            <div className="flex gap-0.5 text-[#00aa6c]">
                                {[0, 1, 2, 3, 4].map((i) => (
                                    <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                                ))}
                            </div>
                            <span className="font-mono text-xs text-nomad-paper/60 uppercase tracking-widest">TripAdvisor</span>
                        </div>
                        <p className="text-nomad-paper/70 text-sm italic">&ldquo;Best part of our trip!! Great scenic views, and the driver was very friendly.&rdquo;</p>
                    </div>
                </div>

                {/* Interactive booking form — client island */}
                <BookingForm />
            </main>

            <GlobalFooter />
        </div>
    );
}
