import { readFileSync } from "node:fs";

const { competencias } = JSON.parse(
  readFileSync(new URL("./competencias.json", import.meta.url), "utf-8")
);
const SLUGS = competencias.map((c) => c.slug);
const SLUG_DEFAULT = SLUGS[0];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        { source: "/ai", destination: "/index.html" },
        ...SLUGS.flatMap((slug) => [
          { source: `/${slug}`, destination: "/index.html" },
          { source: `/${slug}/ai`, destination: "/index.html" },
        ]),
      ],
    };
  },

  async redirects() {
    return [
      { source: "/copiloto", destination: `/${SLUG_DEFAULT}/copiloto`, permanent: false },
      { source: "/publico", destination: "/ai", permanent: false },
    ];
  },
};

export default nextConfig;
