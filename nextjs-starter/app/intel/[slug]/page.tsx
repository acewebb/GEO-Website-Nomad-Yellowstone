import { getPostBySlug, getAllPosts, getRelatedPosts } from '@/lib/posts';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import ComparisonMatrix from '@/components/ComparisonMatrix';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { buildArticle } from '@/lib/schema/article';
import { buildBreadcrumbList } from '@/lib/schema/breadcrumbList';
import RelatedPosts from '@/components/RelatedPosts';
import BlogImage from '@/components/BlogImage';
import InlineCTA from '@/components/InlineCTA';
import GlobalHeader from '@/components/GlobalHeader';
import GlobalFooter from '@/components/GlobalFooter';

function formatSeoTitle(title: string): string {
    if (title.length + ' | Nomad Yellowstone'.length <= 60) {
        return `${title} | Nomad Yellowstone`;
    }
    if (title.length + ' | Nomad'.length <= 60) {
        return `${title} | Nomad`;
    }
    return title;
}

function injectCTA(content: string, title: string): string {
    const lines = content.split('\n');
    let firstHeadingIndex = -1;
    let secondHeadingIndex = -1;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.startsWith('#')) {
            if (firstHeadingIndex === -1) {
                firstHeadingIndex = i;
            } else {
                secondHeadingIndex = i;
                break;
            }
        }
    }

    // Clean title for comparison
    const cleanTitle = title.toLowerCase().replace(/[^a-z0-9]/g, '');

    // Get the first heading text
    let isFirstHeadingTitle = false;
    if (firstHeadingIndex !== -1) {
        const headingText = lines[firstHeadingIndex]
            .replace(/^#+\s+/, '')
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '');
        if (headingText.includes(cleanTitle) || cleanTitle.includes(headingText)) {
            isFirstHeadingTitle = true;
        }
    }

    // Determine target index where to insert CTA
    let targetIndex = -1;
    if (isFirstHeadingTitle && secondHeadingIndex !== -1) {
        targetIndex = secondHeadingIndex;
    } else if (firstHeadingIndex !== -1) {
        targetIndex = firstHeadingIndex;
    }

    if (targetIndex !== -1) {
        lines.splice(targetIndex, 0, '\n<InlineCTA />\n');
        return lines.join('\n');
    }

    return content + '\n\n<InlineCTA />\n';
}

export async function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) {
        notFound();
    }
    const ogImage = post.image || '/sawtelle.png';
    const seoTitle = formatSeoTitle(post.title);

    return {
        title: seoTitle,
        description: post.description,
        alternates: { canonical: `https://nomadyellowstone.com/intel/${slug}` },
        openGraph: {
            title: post.title,
            description: post.description,
            url: `https://nomadyellowstone.com/intel/${slug}`,
            images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
            type: 'article',
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.description,
            images: [ogImage],
        },
    };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) {
        notFound();
    }
    const relatedPosts = getRelatedPosts(slug, 3);

    const articleSchema = buildArticle({
        headline: post.title,
        description: post.description,
        image: post.image || '/sawtelle.png',
        datePublished: post.date,
        slug: post.slug,
    });

    const breadcrumbSchema = buildBreadcrumbList([
        { name: 'Trip Planning Guides', url: 'https://nomadyellowstone.com/intel' },
        { name: post.title, url: `https://nomadyellowstone.com/intel/${post.slug}` },
    ]);

    return (
        <div className="min-h-screen flex flex-col bg-nomad-black text-foreground font-body bg-topo">
            <JsonLd data={articleSchema} />
            <JsonLd data={breadcrumbSchema} />
            <GlobalHeader />

            <article className="flex-grow container mx-auto px-4 pt-32 md:pt-40 pb-20 max-w-4xl">
                {/* Post Header */}
                <div className="mb-12 text-center">
                    <div className="inline-block px-3 py-1 border border-accent/30 rounded-full mb-6">
                        <span className="font-mono text-xs text-accent tracking-widest uppercase bg-accent/10 px-2 py-1 rounded">
                            {post.tags?.[0] || 'Field Guide'}
                        </span>
                    </div>
                    <h1 className="font-heading text-4xl md:text-6xl text-white uppercase leading-tight mb-6">
                        {post.title}
                    </h1>
                    <div className="flex items-center justify-center gap-6 text-nomad-paper/50 font-mono text-xs tracking-widest uppercase">
                        <span>{post.date}</span>
                        <span>//</span>
                        <span>{post.author}</span>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="relative w-full aspect-video mb-16 rounded-sm overflow-hidden border border-white/10 shadow-2xl">
                    {post.image && (
                        <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 896px"
                            className="object-cover"
                        />
                    )}
                </div>

                {/* GEO Optimization Box */}
                <div className="bg-white/5 border-l-4 border-accent p-8 mb-12 rounded-r-sm">
                    <h2 className="font-heading text-xl text-white uppercase mb-4 flex items-center gap-3">
                        <span className="text-accent">★</span> Key Takeaways (TL;DR)
                    </h2>
                    <p className="text-nomad-paper italic text-lg leading-relaxed">
                        {post.description} For 2027, our prime backcountry season runs May 15 through October 31 — book early for morning and sunset slots.
                    </p>
                </div>

                {/* MDX Content */}
                <div className="prose prose-invert prose-lg max-w-none prose-headings:font-heading prose-headings:uppercase prose-headings:tracking-wide prose-a:text-accent prose-img:rounded-sm">
                    <MDXRemote source={injectCTA(post.content, post.title)} components={{ ComparisonMatrix, BlogImage, InlineCTA, img: (props: any) => <BlogImage src={props.src || ''} alt={props.alt || ''} className={props.className || ''} /> }} />
                </div>

                {/* Tour Call to Action + Commercial Money Page Cross-Links */}
                <div className="mt-20 p-8 glass-panel border border-white/10 rounded-sm flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                    <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-heading text-3xl text-nomad-black">N</span>
                    </div>
                    <div>
                        <h2 className="font-heading text-2xl text-white uppercase mb-2">Ready to Explore the Backcountry?</h2>
                        <p className="text-nomad-paper/70 mb-5 max-w-lg">
                            Skip the crowds and self-drive rental liability. Ride as a passenger in our guided Can-Am Commander ATV tours departing 20 minutes from West Yellowstone.
                        </p>
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                            <Link href="/booking" className="btn-primary px-8 py-3 text-base inline-block">
                                Check 2027 Availability (15% Off)
                            </Link>
                            <Link href="/west-yellowstone-atv-tours" className="font-mono text-xs uppercase tracking-wider text-accent hover:text-white transition-colors">
                                West Yellowstone Tours →
                            </Link>
                            <Link href="/rental-vs-guided" className="font-mono text-xs uppercase tracking-wider text-nomad-paper/70 hover:text-white transition-colors">
                                Rental vs Guided →
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Related Posts — internal cross-links */}
                <RelatedPosts posts={relatedPosts} />
            </article>

            <GlobalFooter />
        </div>
    );
}
