import Image from "next/image";
import Link from "next/link";
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbList } from '@/lib/schema/breadcrumbList';
import GlobalHeader from '@/components/GlobalHeader';
import GlobalFooter from '@/components/GlobalFooter';

export const metadata = {
    title: "The Fleet: Can-Am Commander MAX XT | Nomad Yellowstone",
    description: "Nomad Yellowstone utilizes purpose-built Can-Am Commander Max XT vehicles for all guided off-road excursions.",
    alternates: { canonical: 'https://nomadyellowstone.com/fleet' },
    openGraph: {
        title: "The Fleet: Can-Am Commander MAX XT | Nomad Yellowstone",
        description: "Nomad Yellowstone utilizes purpose-built Can-Am Commander Max XT vehicles for all guided off-road excursions.",
        url: "https://nomadyellowstone.com/fleet",
        siteName: "Nomad Yellowstone",
        images: [
            {
                url: "https://nomadyellowstone.com/atv_action.png",
                width: 1200,
                height: 630,
                alt: "Rugged Can-Am Commander Max XT showcasing 14-inch suspension travel over backcountry rocks entirely separated from the pavement in Island Park.",
            },
        ],
        locale: "en_US",
        type: "website",
    },
};

export default function FleetPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Vehicle",
        "name": "Can-Am Commander MAX XT",
        "image": "https://nomadyellowstone.com/atv_action.png",
        "description": "Nomad Yellowstone utilizes purpose-built Can-Am Commander Max XT vehicles for all passenger-only guided off-road expeditions. Features 100HP Rotax engines, 14-inch suspension travel, and stadium seating.",
        "brand": {
            "@type": "Brand",
            "name": "Can-Am"
        },
        "seatingCapacity": 5
    };

    return (
        <div className="min-h-screen flex flex-col font-body bg-background text-foreground selection:bg-accent selection:text-white overflow-x-hidden">
            <JsonLd data={jsonLd} />
            <JsonLd data={buildBreadcrumbList([{ name: 'The Fleet', url: 'https://nomadyellowstone.com/fleet' }])} />
            <GlobalHeader />

            <main className="flex-grow bg-nomad-paper flex flex-col relative z-10 w-full overflow-hidden pt-20 md:pt-28">
                <section className="py-32 relative overflow-hidden">
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <span className="font-mono text-nomad-black text-sm tracking-widest mb-2 block font-bold">// THE FLEET</span>
                                <h1 className="font-heading text-6xl text-nomad-black uppercase mb-6 text-distressed drop-shadow-sm leading-none">Can-Am Commander <br /> MAX XT</h1>

                                <div className="space-y-6">
                                    <p className="text-nomad-black font-medium text-lg leading-relaxed drop-shadow-sm">
                                        This isn’t a rental beater. It’s a purpose-built backcountry machine. We trust the Can-Am Commander MAX XT to safely transport our passengers to 10,000-foot peaks that standard vehicles simply cannot reach.
                                    </p>

                                    <div className="grid grid-cols-2 gap-6 pt-4">
                                        <div className="bg-nomad-black p-6 border border-nomad-black/20 text-center">
                                            <p className="text-nomad-red font-heading text-4xl font-black drop-shadow-md tracking-wider">100 HP</p>
                                            <p className="text-white text-xs font-mono uppercase font-bold drop-shadow-sm mt-2">Rotax V-Twin Engine</p>
                                        </div>
                                        <div className="bg-nomad-black p-6 border border-nomad-black/20 text-center">
                                            <p className="text-nomad-red font-heading text-4xl font-black drop-shadow-md tracking-wider">14 in</p>
                                            <p className="text-white text-xs font-mono uppercase font-bold drop-shadow-sm mt-2">Suspension Travel</p>
                                        </div>
                                        <div className="bg-nomad-black p-6 border border-nomad-black/20 text-center">
                                            <p className="text-nomad-red font-heading text-4xl font-black drop-shadow-md tracking-wider">5 Seats</p>
                                            <p className="text-white text-xs font-mono uppercase font-bold drop-shadow-sm mt-2">Stadium Seating</p>
                                        </div>
                                        <div className="bg-nomad-black p-6 border border-nomad-black/20 text-center">
                                            <p className="text-nomad-red font-heading text-4xl font-black drop-shadow-md tracking-wider">Zero</p>
                                            <p className="text-white text-xs font-mono uppercase font-bold drop-shadow-sm mt-2">Windows / Barriers</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="relative h-[600px] w-full overflow-hidden shadow-2xl">
                                <Image src="/can-am-commander.jpg" alt="Rugged Can-Am Commander Max XT showcasing 14-inch suspension travel over backcountry rocks entirely separated from the pavement in Island Park." fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 800px" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 7: FINAL CALL */}
                <section className="py-32 relative flex items-center justify-center overflow-hidden z-10 border-t border-[rgba(0,0,0,0.1)]">
                    <Image src="/sawtelle.png" alt="Sawtelle Peak backcountry trail in Island Park, Idaho" fill sizes="100vw" className="object-cover opacity-15 mix-blend-multiply" />
                    <div className="absolute inset-0 bg-gradient-to-t from-nomad-paper via-transparent to-transparent opacity-50 pointer-events-none"></div>

                    <div className="relative z-10 text-center px-4">
                        <h2 className="font-heading text-6xl md:text-8xl text-nomad-black uppercase mb-12 opacity-100 text-distressed drop-shadow-md">Choose Your Tour</h2>
                        <Link href="/expeditions" className="btn-primary px-12 py-6 text-xl">
                            VIEW TOURS
                        </Link>
                    </div>
                </section>
            </main>

            <GlobalFooter />
        </div>
    );
}
