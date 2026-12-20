// ┌─────────────────────────────────────────────────────────────┐
// │  포트폴리오 위젯 모음                                         │
// │  원하는 컴포넌트를 page.tsx에 import해서 사용                  │
// └─────────────────────────────────────────────────────────────┘
"use client";
import { useState, useEffect , useRef } from "react";
import { useLocale } from "next-intl";

// ══════════════════════════════════════════════════════════════
// 1. 실시간 방문자 카운터 (Supabase 연동)
// 사용: <VisitorCounter />
// ══════════════════════════════════════════════════════════════
export function VisitorCounter() {

  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/pageview").then(r => r.json()).then(d => setTotal(d.total));
  }, []);

  if (total === null) return null;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--neutral-on-background-weak)" }}>
      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#1D9E75", animation: "tlpulse 2s infinite" }} />
      지금까지 {total.toLocaleString()}명이 방문했어요.
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// 2. 현재 상태 배지 (프리랜서 가능 여부 등)
// 사용: <StatusBadge />
// 내용은 STATUS 객체만 수정하면 됨
// ══════════════════════════════════════════════════════════════
const STATUS = {
  available: false,           // ← true/false만 바꾸면 됨
  label: "사이드 프로젝트 협업 가능",
  labelOff: "현재 바쁨",
};

export function StatusBadge() {
  return (
    <div style={{
      display:"inline-flex", alignItems:"center", gap:6,
      padding:"4px 12px", borderRadius:20, fontSize:12,
      border: STATUS.available
        ? "1px solid #1D9E7566"
        : "1px solid var(--neutral-alpha-medium)",
      color: STATUS.available ? "#1D9E75" : "var(--neutral-on-background-weak)",
      background: STATUS.available ? "#1D9E7511" : "transparent",
    }}>
      <div style={{
        width:6, height:6, borderRadius:"50%",
        background: STATUS.available ? "#1D9E75" : "var(--neutral-alpha-strong)",
        animation: STATUS.available ? "tlpulse 2s infinite" : "none",
      }} />
      {STATUS.available ? STATUS.label : STATUS.labelOff}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// 3. 기술 스택 인터랙티브 그리드
// 사용: <SkillGrid />
// SKILL_DATA에 항목 추가/수정
// ══════════════════════════════════════════════════════════════
const SKILL_GROUPS = [
  {
    mark: "AI",
    title: "AI & Machine Learning",
    titleEn: "AI & Machine Learning",
    focus: true,
    items: ["LLM", "RAG", "AI Agent", "Computer Vision", "PyTorch", "TensorFlow", "Transformers", "Hugging Face", "LangChain", "FAISS", "OpenCV", "YOLO"],
  },
  {
    mark: "API",
    title: "Backend & Web",
    titleEn: "Backend & Web",
    focus: true,
    items: ["Python", "FastAPI", "Flask", "REST API", "JavaScript", "TypeScript", "Next.js", "React", "HTMX", "C++"],
  },
  {
    mark: "OPS",
    title: "Cloud & DevOps",
    titleEn: "Cloud & DevOps",
    focus: true,
    items: ["AWS", "Kubernetes", "Docker", "Linux", "Nginx", "Jenkins", "GitLab", "Argo CD", "Harbor", "SonarQube", "RPA"],
  },
  {
    mark: "DATA",
    title: "Data & Monitoring",
    titleEn: "Data & Monitoring",
    focus: false,
    items: ["MySQL", "MongoDB", "Redis", "Prometheus", "Grafana", "Weights & Biases", "Tableau", "Plotly", "SQLite"],
  },
  {
    mark: "TEAM",
    title: "Collaboration & Tools",
    titleEn: "Collaboration & Tools",
    focus: false,
    items: ["Git", "GitHub Actions", "Confluence"],
  },
];

export function SkillGrid() {
  const isEn = useLocale() === "en";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12 }}>
      {SKILL_GROUPS.map((group) => (
        <section
          key={group.mark}
          style={{
            minWidth: 0,
            padding: "16px 16px 14px",
            borderRadius: 16,
            border: "1px solid var(--neutral-alpha-medium)",
            background: group.focus
              ? "linear-gradient(145deg, var(--background-overlay), color-mix(in srgb, var(--brand-solid-strong) 5%, var(--background-secondary)))"
              : "var(--background-secondary)",
            boxShadow: group.focus ? "0 10px 28px rgba(28, 42, 68, 0.055), inset 0 1px 0 rgba(255,255,255,0.32)" : "0 5px 16px rgba(28,42,68,0.025)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <span style={{
              width: 34,
              height: 34,
              flexShrink: 0,
              display: "inline-grid",
              placeItems: "center",
              borderRadius: "52% 48% 56% 44% / 46% 54% 46% 54%",
              color: "var(--brand-on-background-medium)",
              background: "color-mix(in srgb, var(--brand-solid-strong) 12%, transparent)",
              border: "1px solid color-mix(in srgb, var(--brand-solid-strong) 25%, transparent)",
              fontSize: 9,
              fontWeight: 750,
              letterSpacing: "-0.03em",
            }}>{group.mark}</span>
            <div style={{ minWidth: 0, fontSize: 13, fontWeight: 650, color: "var(--neutral-on-background-strong)" }}>
              {isEn ? group.titleEn : group.title}
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {group.items.map((item) => {
              const featured = ["Python", "FastAPI", "AWS", "Kubernetes", "LLM", "RAG", "AI Agent"].includes(item);
              return (
                <span key={item} style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: 27,
                  padding: "4px 9px",
                  borderRadius: 999,
                  border: featured
                    ? "1px solid color-mix(in srgb, var(--brand-solid-strong) 30%, transparent)"
                    : "1px solid var(--neutral-alpha-medium)",
                  background: featured
                    ? "color-mix(in srgb, var(--brand-solid-strong) 10%, transparent)"
                    : "var(--background-overlay)",
                  color: featured ? "var(--neutral-on-background-strong)" : "var(--neutral-on-background-medium)",
                  fontSize: 11,
                  fontWeight: featured ? 650 : 450,
                }}>{item}</span>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// 4. 현재 듣고 있는 음악 / 읽고 있는 책 (수동 업데이트)
// 사용: <NowWidget />
// ══════════════════════════════════════════════════════════════
const NOW_DATA = {
  music: {
    active: true,          // ← 듣는 음악이 있을 때 true로
    track: "That's Life",
    artist: "Frank Sinatra",
    url: "https://youtu.be/TnlPtaPxXfc?si=q-2eGLXlAE7K5bD6",
  },
  reading: {
    active: true,
    title: "Certified Kubernetes Administrator (CKA) Exam Guide",
    author: "Melony Qin 외",
    url: "https://product.kyobobook.co.kr/detail/S000202227502",
  },
  watching: {
    active: false,
    title: "",
    platform: "",
    url: "",
  },
  studying: {
    active: true,
    title: "기술 블로그 개발",
    platform: "AWS",
    url: "",
  }
};

export function NowWidget() {
  const items = [
    NOW_DATA.music.active && { emoji:"🎵", label:"듣는 중", text:`${NOW_DATA.music.track} — ${NOW_DATA.music.artist}`, url:NOW_DATA.music.url },
    NOW_DATA.reading.active && { emoji:"📚", label:"읽는 중", text:`${NOW_DATA.reading.title} (${NOW_DATA.reading.author})`, url:NOW_DATA.reading.url },
    NOW_DATA.watching.active && { emoji:"📺", label:"보는 중", text:`${NOW_DATA.watching.title} (${NOW_DATA.watching.platform})`, url:NOW_DATA.watching.url },
    NOW_DATA.studying.active && { emoji:"💻", label:"하는 중", text:`${NOW_DATA.studying.title} (${NOW_DATA.studying.platform})`, url:NOW_DATA.studying.url },
  ].filter(Boolean) as { emoji:string; label:string; text:string; url:string }[];

  if (!items.length) return null;

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
      <p style={{ fontSize:11, color:"var(--neutral-on-background-weak)", textTransform:"uppercase", letterSpacing:".5px", margin:0 }}>
        요즘
      </p>
      {items.map((item, i) => (
        <div key={i} style={{
          display:"flex", alignItems:"center", gap:8,
          fontSize:12, color:"var(--neutral-on-background-medium)",
        }}>
          <span style={{ fontSize:14 }}>{item.emoji}</span>
          <span style={{ color:"var(--neutral-on-background-weak)" }}>{item.label}</span>
          <span>{item.text}</span>
        </div>
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// 5. GitHub 기여 히트맵 (간단 버전 — 이미지 기반)
// 사용: <GitHubCard username="Bae-SeungHo" />
// ══════════════════════════════════════════════════════════════
export function GitHubCard({ username }: { username: string }) {
  return (
    <div style={{
      padding:"1rem 1.25rem",
      border:"0.5px solid var(--neutral-alpha-medium)",
      borderRadius:12, background:"var(--background-overlay)",
    }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
        <div style={{ width:32, height:32, borderRadius:"50%", overflow:"hidden" }}>
          <img
            src={`https://avatars.githubusercontent.com/${username}`}
            alt={username} width={32} height={32}
            style={{ width:"100%", height:"100%", objectFit:"cover" }}
          />
        </div>
        <div>
          <div style={{ fontSize:13, fontWeight:500, color:"var(--neutral-on-background-strong)" }}>{username}</div>
          <a href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer"
            style={{ fontSize:11, color:"var(--neutral-on-background-weak)" }}>
            github.com/{username}
          </a>
        </div>
      </div>
      {/* GitHub README Stats 이미지 (자동 업데이트) */}
      <img
        src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&hide_border=true&bg_color=00000000&title_color=7F77DD&text_color=888780&icon_color=1D9E75`}
        alt="GitHub stats"
        style={{ width:"100%", height:"auto" }}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// 6. 프로젝트 임팩트 숫자 카운터
// 사용: <ImpactStats />
// STATS 배열 수정으로 값 변경
// ══════════════════════════════════════════════════════════════
const STATS_KO = [
  { value: 4, prefix: "", suffix: "년+", label: "현업 경험" },
  { value: 5, prefix: "", suffix: "", label: "KB 실무 프로젝트" },
  { value: 10, prefix: "", suffix: "+", label: "수상" },
  { value: 0, prefix: "$", suffix: "", label: "사이트 운영 비용" },
];

const STATS_EN = [
  { value: 4, prefix: "", suffix: "yrs+", label: "Industry experience" },
  { value: 5, prefix: "", suffix: "", label: "KB Projects" },
  { value: 10, prefix: "", suffix: "+", label: "Awards" },
  { value: 0, prefix: "$", suffix: "", label: "Site operating cost" },
];

function useCountUp(target: number, active: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / 40;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(timer); }
      else setVal(Math.floor(start));
    }, 30);
    return () => clearInterval(timer);
  }, [active, target]);
  return val;
}

function StatCard({ value, prefix = "", suffix, label }: { value: number; prefix?: string; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActive(true); obs.disconnect(); } }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const count = useCountUp(value, active);
  return (
    <div ref={ref} style={{
      background:"linear-gradient(150deg, var(--background-overlay), var(--background-secondary))",
      border: "1px solid var(--neutral-alpha-medium)",
      borderRadius:14,
      padding:"1rem",
      textAlign:"center",
      boxShadow:"0 7px 20px rgba(28, 42, 68, 0.045), inset 0 1px 0 rgba(255,255,255,0.28)",
    }}>
      <div style={{ fontSize:28, fontWeight:500, color:"var(--neutral-on-background-strong)" }}>
        {prefix}{count}{suffix}
      </div>
      <div style={{ fontSize:12, color:"var(--neutral-on-background-weak)", marginTop:4 }}>
        {label}
      </div>
    </div>
  );
}

export function ImpactStats() {
  const locale = useLocale();
  const STATS = locale === "en" ? STATS_EN : STATS_KO;
  return (
    <div style={{
      display:"grid",
      gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",
      gap:10,
      padding:12,
      borderRadius:18,
      border:"1px solid var(--neutral-alpha-weak)",
      background:"linear-gradient(135deg, color-mix(in srgb, var(--brand-solid-strong) 4%, var(--background-secondary)), var(--background-overlay))",
      boxShadow:"0 12px 32px rgba(28, 42, 68, 0.045)",
    }}>
      {STATS.map((s, i) => <StatCard key={i} {...s} />)}
    </div>
  );
}
