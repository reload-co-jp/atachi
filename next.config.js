/** @type {import('next').NextConfig} */

const nextConfig = {
  // 独自ドメインの直下で配信するため basePath は設定しない
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
