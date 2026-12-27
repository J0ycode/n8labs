import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve complete studio documents so the page-transition runtime owns navigation.
  async rewrites() {
    return {
      beforeFiles: ["index", "about", "work", "contact"].map((page) => ({
        source: page === "index" ? "/" : `/${page}`,
        destination: `/studio-pages/${page}.html`,
      })),
      afterFiles: [],
      fallback: [],
    };
  },
  // Long-lived caching for static media. Astro images and fonts are content-hashed, so they are
  // immutable. Astro CSS/JS is not: some of it is edited in place, so it is never marked immutable.
  async headers() {
    const media = "public, max-age=86400, stale-while-revalidate=604800";
    return [
      { source: "/:file(.+\\.(?:png|webp|avif|jpg|svg|ico|woff2))", headers: [{ key: "Cache-Control", value: media }] },
      { source: "/_astro/:file(.+\\.(?:avif|webp|png|jpg|woff2))", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/_astro/:file(.+\\.(?:css|js))", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] },
      { source: "/projects/:path*", headers: [{ key: "Cache-Control", value: media }] },
      { source: "/journey/:path*", headers: [{ key: "Cache-Control", value: media }] },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
