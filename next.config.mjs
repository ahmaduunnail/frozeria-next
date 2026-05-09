/** @type {import('next').NextConfig} */
const minioPublicUrl = new URL(
  process.env.MINIO_PUBLIC_URL ?? "http://localhost:9000"
)

const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: minioPublicUrl.protocol.replace(":", ""),
        hostname: minioPublicUrl.hostname,
        port: minioPublicUrl.port,
        pathname: "/**",
      },
    ],
  },
}

export default nextConfig
