/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // যেকোনো external domain থেকে image allow করবে
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],

    // SVG import allow (⚠️ trusted source হলে ভালো)
    dangerouslyAllowSVG: true,

    // SVG এর জন্য extra security
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",

    // বড় image এর restriction উঠানো
    deviceSizes: [320, 420, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 512],

    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
