import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';

const STATIC_LAST_UPDATED = new Date('2026-12-29T00:00:00Z');
const LEGAL_LAST_UPDATED = new Date('2026-02-15T00:00:00Z');

export default function sitemap(): MetadataRoute.Sitemap {
    const posts = getAllPosts();
    const baseUrl = 'https://nomadyellowstone.com';
    const today = new Date();

    const blogUrls = posts.map((post) => {
        const postDate = new Date(post.date);
        // Clamp future dates to today to avoid confusing search crawlers
        const lastMod = postDate > today ? today : postDate;
        return {
            url: `${baseUrl}/intel/${post.slug}`,
            lastModified: lastMod,
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        };
    });

    return [
        {
            url: baseUrl,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'weekly',
            priority: 1,
        },
        {
            url: `${baseUrl}/booking`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/intel`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/intel/answers`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/location`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.6,
        },
        {
            url: `${baseUrl}/safety`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.6,
        },
        {
            url: `${baseUrl}/west-yellowstone-atv-tours`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'weekly',
            priority: 0.95,
        },
        {
            url: `${baseUrl}/rental-vs-guided`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/island-park-atv-tours`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/yellowstone-atv-tours`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/things-to-do-island-park`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/expeditions`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/fleet`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.6,
        },
        {
            url: `${baseUrl}/trip-prep`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.6,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: STATIC_LAST_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.5,
        },
        {
            url: `${baseUrl}/privacy`,
            lastModified: LEGAL_LAST_UPDATED,
            changeFrequency: 'yearly',
            priority: 0.1,
        },
        {
            url: `${baseUrl}/terms`,
            lastModified: LEGAL_LAST_UPDATED,
            changeFrequency: 'yearly',
            priority: 0.1,
        },
        ...blogUrls,
    ];
}
