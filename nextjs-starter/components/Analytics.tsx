'use client';

import { useEffect, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";
import Script from "next/script";
import { sendGtag, trackEvent } from "@/lib/analytics";

const GA4_ID = "G-C1CPRHB11Z";
const GADS_ID = "AW-18195711733";

function RouteAndClickTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Fire clean GA4 page_view on initial load and every Next.js App Router navigation
  useEffect(() => {
    const query = searchParams?.toString();
    const pagePath = query ? `${pathname}?${query}` : pathname;

    sendGtag("event", "page_view", {
      page_path: pagePath,
      page_location: window.location.href,
      page_title: document.title,
      send_to: GA4_ID,
    });
  }, [pathname, searchParams]);

  // Track high-intent clicks sitewide: tel: phone calls, booking CTAs, and outbound links
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      const linkText = (anchor.textContent || "").trim().slice(0, 80);
      const currentPath = window.location.pathname;

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", {
          phone_number: href.replace("tel:", ""),
          link_text: linkText,
          page_path: currentPath,
        });
        trackEvent("generate_lead", {
          lead_type: "phone_call",
          page_path: currentPath,
        });
        return;
      }

      if (href === "/booking" || href.startsWith("/booking?")) {
        trackEvent("book_cta_click", {
          link_text: linkText,
          page_path: currentPath,
        });
        return;
      }

      if (href.startsWith("http://") || href.startsWith("https://")) {
        try {
          const url = new URL(href);
          if (url.hostname !== window.location.hostname) {
            trackEvent("outbound_click", {
              link_url: href,
              link_domain: url.hostname,
              link_text: linkText,
              page_path: currentPath,
            });
          }
        } catch {
          // Ignore malformed URLs
        }
      }
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}

export default function Analytics() {
  return (
    <>
      <VercelAnalytics />

      {/* Single consolidated Google Tag (GA4 + Google Ads) */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
      />
      <Script
        id="google-tag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA4_ID}', { send_page_view: false });
            gtag('config', '${GADS_ID}');
          `,
        }}
      />

      <Suspense fallback={null}>
        <RouteAndClickTracker />
      </Suspense>
    </>
  );
}
