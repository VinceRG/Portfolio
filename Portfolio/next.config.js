/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.GITHUB_PAGES === "true" ? "/Portfolio" : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH:
      process.env.GITHUB_PAGES === "true" ? "/Portfolio" : "",
  },
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
