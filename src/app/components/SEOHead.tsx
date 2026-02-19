import { useEffect } from "react";

interface SEOHeadProps {
    title: string;
    description: string;
    canonical?: string;
    ogImage?: string;
    ogType?: string;
    jsonLd?: object | object[];
}

function setMeta(name: string, content: string, property = false) {
    const attr = property ? "property" : "name";
    let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
    if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
    }
    el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
    let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
    }
    el.setAttribute("href", href);
}

export function SEOHead({
    title,
    description,
    canonical,
    ogImage = "https://YOUR_DOMAIN/truck.png",
    ogType = "website",
    jsonLd,
}: SEOHeadProps) {
    useEffect(() => {
        // Title
        document.title = title;

        // Meta description
        setMeta("description", description);

        // Canonical
        if (canonical) setLink("canonical", canonical);

        // Open Graph
        setMeta("og:title", title, true);
        setMeta("og:description", description, true);
        setMeta("og:type", ogType, true);
        setMeta("og:site_name", "101 Solutions", true);
        setMeta("og:image", ogImage, true);
        setMeta("og:image:alt", "101 Solutions – Truck Dispatch Services", true);
        if (canonical) setMeta("og:url", canonical, true);

        // Twitter Card
        setMeta("twitter:card", "summary_large_image");
        setMeta("twitter:title", title);
        setMeta("twitter:description", description);
        setMeta("twitter:image", ogImage);

        // JSON-LD
        if (jsonLd) {
            const schemas = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
            // Remove old page-level JSON-LD scripts (not the global org one)
            document.querySelectorAll('script[data-seo-page="true"]').forEach((s) => s.remove());
            schemas.forEach((schema) => {
                const script = document.createElement("script");
                script.type = "application/ld+json";
                script.setAttribute("data-seo-page", "true");
                script.textContent = JSON.stringify(schema);
                document.head.appendChild(script);
            });
        }

        return () => {
            // Cleanup page-level JSON-LD on unmount
            document.querySelectorAll('script[data-seo-page="true"]').forEach((s) => s.remove());
        };
    }, [title, description, canonical, ogImage, ogType, jsonLd]);

    return null;
}
