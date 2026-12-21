// GitHub API 호출이 실패했을 때 표시하는 공개 저장소의 최근 목록.
// 설명과 업데이트 날짜는 공개 저장소 메타데이터를 바탕으로 유지합니다.
import type { Repo } from "@/utils/github";

export const GITHUB_FALLBACK: Repo[] = [
  { name: "nextjs-portfolio", html_url: "https://github.com/BaeDoge/nextjs-portfolio", description: "Personal portfolio built with Next.js, MDX and an AI-assisted knowledge base.", language: "TypeScript", fork: false, archived: false, pushed_at: "2026-12-21T00:00:00Z" },
  { name: "python-issue-crawler", html_url: "https://github.com/BaeDoge/python-issue-crawler", description: "GitHub issue collection, isolated execution checks, LLM review and multi-repository publishing.", language: "Python", fork: false, archived: false, pushed_at: "2026-12-20T06:31:24Z" },
  { name: "nextjs-hotel-platform", html_url: "https://github.com/BaeDoge/nextjs-hotel-platform", description: "Accommodation discovery with multi-source ratings and Korean-language review insights.", language: "Python", fork: false, archived: false, pushed_at: "2026-12-20T04:13:57Z" },
  { name: "python-buyma-management", html_url: "https://github.com/BaeDoge/python-buyma-management", description: "Product price comparison and rule-based batch changes with pre-execution review.", language: "Python", fork: false, archived: false, pushed_at: "2026-12-20T04:11:39Z" },
  { name: "python-image-generator", html_url: "https://github.com/BaeDoge/python-image-generator", description: "Local GPU image generation pipeline with output validation and carousel composition.", language: "Python", fork: false, archived: false, pushed_at: "2026-12-20T03:59:53Z" },
  { name: "python-knowledge-store", html_url: "https://github.com/BaeDoge/python-knowledge-store", description: "Local knowledge base and search API powered by FastAPI and SQLite FTS5.", language: "Python", fork: false, archived: false, pushed_at: "2026-12-17T10:01:24Z" },
  { name: "python-ai-news-crawler", html_url: "https://github.com/BaeDoge/python-ai-news-crawler", description: "RSS and GitHub collection with optional LLM analysis and structured reports.", language: "Python", fork: false, archived: false, pushed_at: "2026-12-17T10:00:52Z" },
  { name: "nextjs-tech-blog", html_url: "https://github.com/BaeDoge/nextjs-tech-blog", description: "Technical learning blog covering algorithms, troubleshooting and engineering research.", language: "MDX", fork: false, archived: false, pushed_at: "2026-11-06T00:00:00Z" },
  { name: "python-share-calender", html_url: "https://github.com/BaeDoge/python-share-calender", description: "Shared calendar, tasks and work-document platform.", language: "Python", fork: false, archived: false, pushed_at: "2026-11-06T00:00:00Z" },
  { name: "java8-develop-env", html_url: "https://github.com/BaeDoge/java8-develop-env", description: "Offline Java 8 and Gradle setup kit for restricted Windows environments.", language: "Batchfile", fork: false, archived: false, pushed_at: "2026-11-03T00:00:00Z" },
  { name: "python-youtube-audio-library-crawler", html_url: "https://github.com/BaeDoge/python-youtube-audio-library-crawler", description: "Music catalog and duration-based background-music mixer.", language: "Python", fork: false, archived: false, pushed_at: "2026-10-18T00:00:00Z" },
];
