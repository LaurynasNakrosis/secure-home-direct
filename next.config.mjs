/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve images as-is: the Vercel image optimiser quota on this account is used up
    unoptimized: true,
    // Define the remote patterns to allow images from specific domains
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.chv.me",
        port: "",
        pathname: "/images/**", // Allow all images from this path
      },
      {
        protocol: "https",
        hostname: "www.chinavasion.com",
        port: "",
        pathname:
          "/china/wholesale/electronics/cameras-accessories/digital-cameras/**",
      },
    ],
    // Alternatively, you can use the 'domains' field to allow specific hostnames
    // domains: ['cdn.chv.me', 'www.chinavasion.com'],
  },
};

export default nextConfig;
