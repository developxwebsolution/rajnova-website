/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Add old URL -> new URL pairs here.
  async redirects() {
    return [
      { source: "/quote", destination: "/get-a-quote", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/locations", destination: "/service-areas", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ] }];
  },
};
export default nextConfig;
