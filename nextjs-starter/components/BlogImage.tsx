import Image from 'next/image';

/**
 * Optimized image component for MDX blog posts.
 * Replaces raw <img> tags with Next.js <Image> for:
 * - Automatic WebP/AVIF conversion
 * - Responsive srcset generation
 * - Lazy loading with blur placeholder
 * - Proper sizing hints to prevent layout shift
 */
interface BlogImageProps {
    src: string;
    alt: string;
    className?: string;
    priority?: boolean;
}

export default function BlogImage({ src, alt, className = '', priority = false }: BlogImageProps) {
    // Only rewrite nomad-atv-adventure-*.png references which have verified .webp siblings
    const optimizedSrc = /\/blog\/nomad-atv-adventure-\d+\.png$/i.test(src)
        ? src.replace(/\.png$/i, '.webp')
        : src;

    return (
        <div className={`relative w-full overflow-hidden ${className}`} style={{ height: '16rem' }}>
            <Image
                src={optimizedSrc}
                alt={alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 768px, 800px"
                loading={priority ? 'eager' : 'lazy'}
                priority={priority}
            />
        </div>
    );
}
