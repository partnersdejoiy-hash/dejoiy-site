/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Licensed Pexels stock (see data/media.js), optimised and cached by Next.
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }],
  },
  async redirects() {
    return [
      // Old legal links go straight to their final home in one hop.
      ...[
        ["/privacy", "https://www.dejoiy.co.in/privacy"],
        ["/terms", "https://www.dejoiy.co.in/terms"],
        ["/legal", "https://www.dejoiy.co.in/legal#business"],
      ].map(([source, destination]) => ({
        source,
        has: [{ type: "host", value: "business.dejoiy.com" }],
        destination,
        permanent: false,
      })),
      // The site moved from business.dejoiy.com; keep every old link working.
      {
        source: "/:path*",
        has: [{ type: "host", value: "business.dejoiy.com" }],
        destination: "https://solutions.dejoiy.com/:path*",
        permanent: true,
      },
      { source: "/favicon.ico", destination: "/favicon.png", permanent: true },
      // One set of terms and privacy for every DEJOIY platform lives on dejoiy.co.in
      { source: "/privacy", destination: "https://www.dejoiy.co.in/privacy", permanent: false },
      { source: "/terms", destination: "https://www.dejoiy.co.in/terms", permanent: false },
      { source: "/legal", destination: "https://www.dejoiy.co.in/legal#business", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/help/:path*",
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      },
      {
        source: "/staff/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
    ];
  },
};
