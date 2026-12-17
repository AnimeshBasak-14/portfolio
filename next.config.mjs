const contentSecurityPolicy = [
  "default-src 'self'",
  // Next.js inlines its bootstrap data, which needs 'unsafe-inline' without a per-request nonce.
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' blob: data:",
  "frame-src https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["three"],
  experimental: { cpus: 1 },
  async headers() {
    // The dev server needs eval for hot reloading, so the CSP only applies to real builds.
    const production = process.env.NODE_ENV === "production";
    return [
      {
        source: "/:path*",
        headers: production
          ? [...securityHeaders, { key: "Content-Security-Policy", value: contentSecurityPolicy }]
          : securityHeaders,
      },
    ];
  },
};

export default nextConfig;
