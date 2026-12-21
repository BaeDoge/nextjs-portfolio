// next.config.mjs
import createNextIntlPlugin from "next-intl/plugin";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Transformers.js v4는 서버 런타임에서 직접 로드합니다.
  serverExternalPackages: ["@huggingface/transformers"],

  outputFileTracingIncludes: {
    // 임베딩/DB가 실패했을 때 프로필 내용으로 답변을 이어갈 수 있도록 포함합니다.
    "/api/chat": ["./kb/profile.ko.md", "./kb/profile.en.md"],
  },

  images: {
    formats: ["image/avif", "image/webp"],
    // A 960px content column at 2x does not need a 3840px candidate.
    deviceSizes: [360, 540, 640, 750, 828, 960, 1080, 1200, 1440, 1600, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 192, 256, 384],
    minimumCacheTTL: 31536000,
    // 외부 이미지 허용 도메인 (GitHub avatar, README 통계 위젯 등)
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "github-readme-stats.vercel.app" },
      { protocol: "https", hostname: "streak-stats.demolab.com" },
    ],
  },

  async redirects() {
    return [
      { source: "/blog/troubleshooting-20261126-160252", destination: "/blog/python-mutable-list-hash-key", permanent: true },
      { source: "/en/blog/troubleshooting-20261126-160252", destination: "/en/blog/python-mutable-list-hash-key", permanent: true },
      { source: "/blog/troubleshooting-20261126-162135", destination: "/blog/python-nonlocal-closure-variable", permanent: true },
      { source: "/en/blog/troubleshooting-20261126-162135", destination: "/en/blog/python-nonlocal-closure-variable", permanent: true },
      { source: "/blog/troubleshooting-20261201-174742", destination: "/blog/keras-string-label-encoding", permanent: true },
      { source: "/en/blog/troubleshooting-20261201-174742", destination: "/en/blog/keras-string-label-encoding", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        // 이미지·폰트 정적 파일 1년 캐시
        source: "/:path*\\.(png|jpg|jpeg|gif|webp|avif|svg|woff2|woff|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);
