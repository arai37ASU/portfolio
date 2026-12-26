// The published site lives under /portfolio, while local development runs at the root.
export const basePath = process.env.NODE_ENV === "production" ? "/portfolio" : "";

// Adds the base path to internal links and images. Leaves full addresses and #anchors alone.
export const withBase = (href: string) => (href.startsWith("/") ? `${basePath}${href}` : href);
