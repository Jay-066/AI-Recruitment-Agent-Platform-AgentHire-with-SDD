/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Hide the floating "N" route/build indicator that `next dev` adds in the corner.
  // It never ships to production; build and runtime errors still open the error overlay.
  devIndicators: false
};

module.exports = nextConfig;
