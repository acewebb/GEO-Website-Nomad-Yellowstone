import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import Image from 'next/image';
import { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbList } from '@/lib/schema/breadcrumbList';
import GlobalHeader from '@/components/GlobalHeader';
import GlobalFooter from '@/components/GlobalFooter';

export const metadata: Metadata = {
    title: "Trip Planning Guides | Nomad Yellowstone",
    description: "Read trip planning guides, trail advice, and backcountry resources for ATV tours near West Yellowstone and Island Park.",
    robots: { index: true, follow: true },
    alternates: { canonical: 'https://nomadyellowstone.com/intel' },
    openGraph: {
        title: 'Trip Planning Guides | Nomad Yellowstone',
        description: 'Read trip planning guides, trail advice, and backcountry resources for ATV tours near West Yellowstone and Island Park.',
        url: 'https://nomadyellowstone.com/intel',
        images: [{ url: '/sawtelle.png', width: 1200, height: 630, alt: 'Nomad Yellowstone Trip Planning Guides' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Trip Planning Guides | Nomad Yellowstone',
        description: 'Read trip planning guides, trail advice, and backcountry resources for ATV tours near West Yellowstone and Island Park.',
        images: ['/sawtelle.png'],
    },
};

export default function BlogIndex() {
    const posts = getAllPosts();

    return (
        <div className="min-h-screen flex flex-col bg-nomad-black text-foreground font-body bg-topo">
            <JsonLd data={buildBreadcrumbList([{ name: 'Trip Planning Guides', url: 'https://nomadyellowstone.com/intel' }])} />
            <GlobalHeader />

            <main className="flex-grow container mx-auto px-4 pt-32 md:pt-40 pb-20">
                <div className="text-center mb-16">
                    <span className="font-mono text-accent text-sm tracking-widest mb-2 block">// PLANNING GUIDES</span>
                    <h1 className="font-heading text-5xl md:text-6xl text-white uppercase">Trip Planning Guides</h1>
                    <p className="text-nomad-paper/80 mt-4 max-w-2xl mx-auto text-lg">
                        Guides, tips, and insights from the edge of the wilderness.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post) => (
                        <Link key={post.slug} href={`/intel/${post.slug}`} className="group relative block h-full">
                            <div className="glass-card h-full rounded-sm overflow-hidden flex flex-col transition-transform duration-300 group-hover:-translate-y-2">

                                {/* Image */}
                                <div className="relative h-48 w-full bg-slate-800">
                                    {/* Ideally use next/image here with real optimization. 
                        Using a simple div placeholder style for now if image fails, 
                        but assuming file exists from sample post. */}
                                    {post.image && (
                                        <Image
                                            src={post.image}
                                            alt={post.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    )}
                                    <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur border border-white/10 px-3 py-1">
                                        <span className="font-mono text-xs text-accent tracking-widest">
                                            {post.tags?.[0] || 'UPDATE'}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="mb-4">
                                        <span className="font-mono text-xs text-white/60 tracking-widest uppercase block mb-2">{post.date}</span>
                                        <h2 className="font-heading text-2xl text-white uppercase group-hover:text-accent transition-colors leading-tight">
                                            {post.title}
                                        </h2>
                                    </div>

                                    <p className="text-white/80 text-sm line-clamp-3 mb-6 flex-grow">
                                        {post.description}
                                    </p>

                                    <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-widest border-t border-white/5 pt-4">
                                        <span>Read Guide</span>
                                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>

            <GlobalFooter />
        </div>
    );
}
