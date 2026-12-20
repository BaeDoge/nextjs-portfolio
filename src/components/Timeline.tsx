// src/components/Timeline.tsx
"use client";
import { useState, useEffect, useRef } from "react";
import { useLocale } from "next-intl";

const SY = 2017;
const mo = (y: number, m: number) => (y - SY) * 12 + (m - 1);

// Keep the server render deterministic, then refresh using the Seoul calendar on the client.
const INITIAL_NOW = { year: 2026, month: 12 };
type TimelineNow = { year: number; month: number };

function readCurrentSeoulMonth(): TimelineNow {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "numeric",
  }).formatToParts(new Date());
  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  return Number.isFinite(year) && month >= 1 && month <= 12
    ? { year, month }
    : INITIAL_NOW;
}

function getTimelineScale(currentYear: number) {
  const endYear = Math.max(currentYear + 1, 2027);
  const totalMonths = (endYear - SY) * 12;
  return {
    years: Array.from({ length: endYear - SY }, (_, index) => SY + index),
    percent: (offset: number) => `${(offset / totalMonths * 100).toFixed(2)}%`,
    span: (start: number, end: number) => `${((end - start) / totalMonths * 100).toFixed(2)}%`,
  };
}

const CATS = [
  { id: "study", label: "학업", labelEn: "Education", color: "#378ADD", light: "#85B7EB" },
  { id: "military", label: "병역", labelEn: "Military Service", color: "#657C62", light: "#A0B89A" },
  { id: "workstudy", label: "근로", labelEn: "Work-study", color: "#8B7BB8", light: "#B5A8D5" },
  { id: "research", label: "연구", labelEn: "Research", color: "#7F77DD", light: "#AFA9EC" },
  { id: "intern", label: "인턴십", labelEn: "Internships", color: "#1D9E75", light: "#5DCAA5" },
  { id: "kb", label: "KB 프로젝트", labelEn: "KB Projects", color: "#D85A30", light: "#F0997B" },
  { id: "external", label: "대내외 활동", labelEn: "Activities", color: "#BA7517", light: "#EF9F27" },
  { id: "comp", label: "공모전·수상", labelEn: "Competitions & Awards", color: "#EF9F27", light: "#FAC775" },
];

// 컬러 참고표 (Once UI 팔레트 기준)
// Purple  계열: #7F77DD (mid) / #AFA9EC (light)
// Teal    계열: #1D9E75 (mid) / #5DCAA5 (light)
// Coral   계열: #D85A30 (mid) / #F0997B (light)
// Pink    계열: #D4537E (mid) / #ED93B1 (light)
// Gray    계열: #888780 (mid) / #B4B2A9 (light)
// Blue    계열: #378ADD (mid) / #85B7EB (light)
// Green   계열: #639922 (mid) / #97C459 (light)
// Amber   계열: #BA7517 (mid) / #EF9F27 (light)
// Red     계열: #E24B4A (mid) / #F09595 (light)

// 사용 안 한 컬러 중 추천
// Indigo  : / 
// Cyan    :  / 
// Rose    : #BE185D / #FDA4AF
// Violet  : #6D28D9 / #C4B5FD
// Lime    : #4D7C0F / #A3E635
// Orange  : #C2410C / #FCA773


export const TIMELINE_ACTS = [
  {
    c: "study",
    t: "영남대학교 정보통신공학과",
    en: "B.S. in Information & Communication Engineering, Yeungnam University",
    sy: 2017, sm: 3, ey: 2023, em: 2,
    d: "전체 GPA 4.21/4.5 · 전공 GPA 4.46/4.5 · 전액장학금",
    dEn: "Overall GPA 4.21/4.5 · Major GPA 4.46/4.5 · Full scholarship",
    g: ["정보통신공학", "GPA 4.21/4.5"],
    gEn: ["Information & Communication Engineering", "GPA 4.21/4.5"],
  },
  {
    c: "research",
    t: "MCL 학부연구원",
    en: "Undergraduate Researcher, Mobile Communication Lab",
    sy: 2020, sm: 11, ey: 2022, em: 2,
    d: "영상처리·의료 IT 연구와 논문 작성 및 학술대회 발표에 참여",
    dEn: "Worked on computer-vision and medical-IT research, including conference paper writing and presentations.",
    g: ["영상처리", "의료 IT"],
    gEn: ["Computer Vision", "Medical IT"],
  },
  {
    c: "intern",
    t: "Qisens AI",
    en: "AI Engineering Intern, Qisens",
    sy: 2022, sm: 3, ey: 2022, em: 6,
    d: "항공 영상 Segmentation 모델 개발·최적화 및 그림자 제거 전처리 개선",
    dEn: "Developed and optimised aerial-image segmentation models and shadow-removal preprocessing.",
    g: ["Segmentation", "Computer Vision"],
    gEn: ["Segmentation", "Computer Vision"],
  },
  {
    c: "intern",
    t: "한국전자통신연구원(ETRI)",
    en: "Research Intern, Electronics and Telecommunications Research Institute",
    sy: 2022, sm: 7, ey: 2022, em: 8,
    d: "PPG·ECG 기반 혈압 추정, Multi-Camera Calibration, Multi-Person Skeleton Detection",
    dEn: "Worked on PPG/ECG blood-pressure estimation, multi-camera calibration, and multi-person skeleton detection.",
    g: ["PPG / ECG", "Computer Vision"],
    gEn: ["PPG / ECG", "Computer Vision"],
  },
  {
    c: "kb",
    t: "AI 금융비서 개발·운영",
    en: "AI Financial Assistant — Development & Operations",
    sy: 2022, sm: 12, ey: 2024, em: 9,
    d: "영상처리·NLP·Vision·Hub 서버와 학습데이터 운영, AWS EKS·Kubernetes 관리",
    dEn: "Operated video-processing, NLP, Vision, and Hub servers, training data, AWS EKS, and Kubernetes.",
    g: ["AI Assistant", "Cloud", "Vision"],
    gEn: ["AI Assistant", "Cloud", "Vision"],
  },
  {
    c: "kb",
    t: "AI 학습관리 플랫폼",
    en: "AI Learning Management Platform",
    sy: 2025, sm: 6, ey: 2026, em: 3,
    d: "고객용·직원용 챗봇과 콜봇의 학습데이터 및 운영 통합 관리",
    dEn: "Unified training-data and operations management for customer and employee chatbots and callbots.",
    g: ["FastAPI", "Data Platform", "RAG"],
    gEn: ["FastAPI", "Data Platform", "RAG"],
  },
  {
    c: "kb",
    t: "고객용 챗봇 생성형 AI 전환",
    en: "Generative AI Transition for Customer Chatbot",
    sy: 2026, sm: 4, ey: 2026, em: 5,
    d: "상품설명서·약관 기반 RAG 지식베이스 구축과 Agent 답변 품질 평가",
    dEn: "Built RAG knowledge bases from product documents and terms, and evaluated Agent responses.",
    g: ["LLM", "RAG", "AI Agent"],
    gEn: ["LLM", "RAG", "AI Agent"],
  },
  {
    c: "kb",
    t: "화상상담시스템 개발·운영",
    en: "Video Consultation System — Development & Operations",
    sy: 2026, sm: 5, ey: INITIAL_NOW.year, em: INITIAL_NOW.month, current: true,
    d: "영상상담과 실명인증·신탁 가입 등 영상통화 업무의 기능 개발 및 운영",
    dEn: "Developing and operating video consultation and related video-call workflows.",
    g: ["Video Service", "Backend"],
    gEn: ["Video Service", "Backend"],
  },
  {
    c: "external",
    t: "대내외 활동",
    en: "External Activities",
    sy: 2023, sm: 3, ey: 2026, em: 8,
    d: "영남대학교 취업 멘토링, 한양대학교 AI 강의 멘토링, ECHO, KB IT’s Your Life 멘토링 등",
    dEn: "Career and AI mentoring, ECHO youth social-contribution programme, and KB IT’s Your Life mentoring.",
    g: ["Mentoring", "Community"],
    gEn: ["Mentoring", "Community"],
  },
  {
    c: "comp",
    t: "AI·데이터·Vision 공모전 및 수상",
    en: "AI, Data, and Computer-Vision Competitions",
    sy: 2020, sm: 12, ey: 2024, em: 11,
    d: "KB·SK·영남대학교·학회 등 여러 공모전 참여 및 10건 이상의 수상",
    dEn: "Competition projects with KB, SK, Yeungnam University, and academic societies; 10+ awards.",
    g: ["10+ Awards", "AI", "Data"],
    gEn: ["10+ Awards", "AI", "Data"],
  },
];

type Act = (typeof TIMELINE_ACTS)[number] & { current?: boolean };

function resolveCurrentDates(acts: Act[], now: TimelineNow): Act[] {
  return acts.map((act) => act.current ? { ...act, ey: now.year, em: now.month } : act);
}

export const DETAIL_EVENTS = [
  ...TIMELINE_ACTS.filter((event) => event.c !== "external"),
  {
    c: "military",
    t: "육군 병장 만기전역",
    en: "Republic of Korea Army — Sergeant",
    sy: 2018, sm: 2, ey: 2019, em: 10,
    d: "3개월 조기진급 후 만기전역",
    dEn: "Completed mandatory military service after early promotion by three months.",
    g: ["병장", "조기진급"], gEn: ["Sergeant", "Early Promotion"],
  },
  {
    c: "workstudy",
    t: "하나테크놀러지 교외근로",
    en: "Hana Technology — University IT Support Work",
    sy: 2020, sm: 3, ey: 2022, em: 11,
    d: "대학 부속 전산지원 기업에서 교외근로 수행",
    dEn: "Worked at a university-affiliated IT support company.",
    g: ["전산지원"], gEn: ["IT Support"],
  },
  {
    c: "external",
    t: "경산시 청년정책참여단",
    en: "Gyeongsan Youth Policy Participation Group",
    sy: 2020, sm: 2, ey: 2022, em: 2,
    d: "청년정책 관련 회의 참여 및 정책 의견 제안",
    dEn: "Joined youth-policy meetings and submitted suggestions.",
    g: ["정책 참여"], gEn: ["Policy Participation"],
  },
  {
    c: "external",
    t: "취업선배 멘토링 · AI 강의 멘토링",
    en: "Career and AI Mentoring",
    sy: 2023, sm: 3, ey: 2024, em: 10,
    d: "영남대학교 취업선배 멘토링 및 한양대학교 AI 강의 멘토링 참여",
    dEn: "Career mentoring at Yeungnam University and AI lecture mentoring at Hanyang University.",
    g: ["Yeungnam", "Hanyang"], gEn: ["Yeungnam", "Hanyang"],
  },
  {
    c: "external",
    t: "ECHO 기업 청년 사회공헌활동",
    en: "ECHO Corporate Youth Social Contribution Programme",
    sy: 2025, sm: 1, ey: 2025, em: 12,
    d: "KB국민은행 기업 청년 사회공헌활동 참여",
    dEn: "Participated in KB Kookmin Bank’s youth social-contribution programme.",
    g: ["ECHO"], gEn: ["ECHO"],
  },
  {
    c: "external",
    t: "KB IT’s Your Life 7기 멘토링",
    en: "KB IT’s Your Life — 7th Cohort Mentor",
    sy: 2026, sm: 7, ey: 2026, em: 8,
    d: "교육 과정 참여자 대상 멘토링 수행",
    dEn: "Mentored participants in the training programme.",
    g: ["Mentoring"], gEn: ["Mentoring"],
  },
];



function useFadeIn(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return {
    ref,
    style: {
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
    } as React.CSSProperties,
  };
}

// ── 교차 배치 세로 타임라인 아이템 ─────────────────────────────
function AltItem({ a, idx, isLast, catMap, isEn }: {
  a: Act; idx: number; isLast: boolean;
  catMap: Record<string, typeof CATS[0]>;
  isEn: boolean;
}) {
  const c = catMap[a.c];
  const isLeft = idx % 2 === 0;
  const isPulse = a.current === true;
  const { ref, style } = useFadeIn(idx * 60);

  const card = (
    <div style={{
      flex: 1,
      padding: "0.9rem 1.1rem",
      borderRadius: 10,
      background: "var(--background-overlay)",
      borderTopWidth: "0.5px",
      borderRightWidth: "0.5px",
      borderBottomWidth: "0.5px",
      borderLeftWidth: isLeft ? "0.5px" : 3,
      borderStyle: "solid",
      borderTopColor: "var(--neutral-alpha-medium)",
      borderRightColor: isLeft ? "var(--neutral-alpha-medium)" : "var(--neutral-alpha-medium)",
      borderBottomColor: "var(--neutral-alpha-medium)",
      borderLeftColor: isLeft ? "var(--neutral-alpha-medium)" : c.color,
      // borderRightWidth: isLeft ? 3 : "0.5px",
      // borderRightColor2: isLeft ? c.color : "var(--neutral-alpha-medium)",
      maxWidth: "calc(50% - 28px)",
      textAlign: isLeft ? "right" : "left",
    }}>
      <div style={{
        fontSize: 12, fontFamily: "monospace",
        color: "var(--neutral-on-background-weak)", marginBottom: 4,
      }}>
        {a.sy}.{String(a.sm).padStart(2,"0")}
        {(a.ey !== a.sy || a.em !== a.sm) && ` — ${a.ey}.${String(a.em).padStart(2,"0")}`}
      </div>
      <div style={{
        display: "inline-block", padding: "1px 7px", borderRadius: 20,
        background: `${c.color}22`, border: `1px solid ${c.color}55`,
        fontSize: 11, fontWeight: 500, color: c.light, marginBottom: 6,
      }}>{isEn ? c.labelEn : c.label}</div>
      <div style={{
        fontSize: 15, fontWeight: 600,
        color: "var(--neutral-on-background-strong)",
        lineHeight: 1.4, marginBottom: 3,
      }}>{isEn ? a.en : a.t}</div>
      {!isEn && a.en && (
        <div style={{ fontSize: 12, color: "var(--neutral-on-background-weak)", fontStyle: "italic", marginBottom: 6 }}>
          {a.en}
        </div>
      )}
      <div style={{ fontSize: 13.5, color: "var(--neutral-on-background-medium)", lineHeight: 1.7 }}>
        {isEn ? a.dEn : a.d}
      </div>
      {a.g && (
        <div style={{
          display: "flex", flexWrap: "wrap", gap: 4, marginTop: 7,
          justifyContent: isLeft ? "flex-end" : "flex-start",
        }}>
          {(isEn ? a.gEn : a.g).map(tag => (
            <span key={tag} style={{
              fontSize: 11, padding: "3px 9px", borderRadius: 20,
              border: `1px solid ${c.color}44`, color: c.light, background: `${c.color}15`,
            }}>{tag}</span>
          ))}
        </div>
      )}
    </div>
  );

  const spacer = <div style={{ flex: 1, maxWidth: "calc(50% - 28px)" }} />;

  return (
    <div ref={ref} style={{ ...style, position: "relative", marginBottom: isLast ? 0 : "1.5rem" }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 0 }}>
        {/* 왼쪽 카드 */}
        {isLeft ? card : spacer}

        {/* 중앙 도트 */}
        <div style={{
          width: 56, flexShrink: 0,
          display: "flex", flexDirection: "column", alignItems: "center",
        }}>
          <div style={{
            width: isPulse ? 14 : 10,
            height: isPulse ? 14 : 10,
            borderRadius: "50%",
            background: c.color,
            border: "2px solid var(--background-default)",
            marginTop: 14,
            animation: isPulse ? "tlpulse 2s infinite" : "none",
            zIndex: 1,
            flexShrink: 0,
          }} />
        </div>

        {/* 오른쪽 카드 */}
        {isLeft ? spacer : card}
      </div>
    </div>
  );
}

// ── 교차 세로 타임라인 ────────────────────────────────────────
function AlternatingTimeline({ now }: { now: TimelineNow }) {
  const isEn = useLocale() === "en";
  const catMap = Object.fromEntries(CATS.map(c => [c.id, c]));
  const sorted = resolveCurrentDates(TIMELINE_ACTS, now).sort((a, b) => mo(a.sy, a.sm) - mo(b.sy, b.sm));

  return (
    <div style={{ position: "relative" }}>
      {/* 중앙 수직선 */}
      <div style={{
        position: "absolute",
        left: "50%", transform: "translateX(-50%)",
        top: 0, bottom: 0, width: 2,
        background: "var(--neutral-alpha-weak)",
      }} />

      {sorted.map((a, idx) => (
        <AltItem
          key={`${a.c}-${a.sy}-${a.sm}-${idx}`}
          a={a} idx={idx}
          isLast={idx === sorted.length - 1}
          catMap={catMap}
          isEn={isEn}
        />
      ))}

      {/* 현재 배지 */}
      <div style={{
        display: "flex", justifyContent: "center",
        alignItems: "center", gap: 6,
        marginTop: "1.5rem",
        fontSize: 12, color: "var(--neutral-on-background-weak)",
      }}>
        <div style={{
          width: 8, height: 8, borderRadius: "50%",
          background: "#E24B4A", animation: "tlpulse 2s infinite",
        }} />
        {isEn ? "In progress" : "현재 진행 중"}
      </div>
      <style>{`@keyframes tlpulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(1.4)}}`}</style>
    </div>
  );
}

// ── 주요 활동 상세 보기 ───────────────────────────────────────
function DetailedActivities({ now }: { now: TimelineNow }) {
  const isEn = useLocale() === "en";
  const [active, setActive] = useState<Act | null>(null);
  const catMap = Object.fromEntries(CATS.map(c => [c.id, c]));
  const resolvedEvents = resolveCurrentDates(DETAIL_EVENTS, now);
  const rowMap = Object.fromEntries(CATS.map(c => [c.id, resolvedEvents.filter(a => a.c === c.id)]));
  const { years, percent, span } = getTimelineScale(now.year);
  const nowOff = mo(now.year, now.month);
  const { ref, style } = useFadeIn(0);

  return (
    <div ref={ref} style={style}>
      <p style={{
        fontSize: 12, fontWeight: 500, fontFamily: "monospace",
        color: "var(--neutral-on-background-weak)",
        letterSpacing: "0.5px", marginBottom: 14, textTransform: "uppercase",
      }}>
        {isEn ? "Detailed Activities" : "상세 활동"}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
        {CATS.map(c => rowMap[c.id]?.length > 0 && (
          <span key={c.id} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--neutral-on-background-weak)" }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: c.color, display: "inline-block" }} />
            {isEn ? c.labelEn : c.label}
          </span>
        ))}
      </div>

      <div style={{
        overflowX: "auto",
        overflowY: "hidden",   // ← 세로 스크롤 완전 제거
      }}>
        <div style={{ minWidth: 560 }}>
          <div style={{ marginLeft: 108, position: "relative", height: 22, marginBottom: 4 }}>
            {years.map(y => (
              <span key={y} style={{
                position: "absolute",
                left: `${((y - SY) * 12 / TM * 100).toFixed(1)}%`,
                transform: "translateX(-50%)",
                fontSize: 10, fontWeight: 500, color: "var(--neutral-on-background-weak)",
              }}>{y}</span>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3,overflow: "hidden"}}>
            {CATS.map(c => {
              const acts = rowMap[c.id] ?? [];
              if (!acts.length) return null;
              return (
                <div key={c.id} style={{ display: "flex", alignItems: "center" }}>
                  <div style={{ width: 108, flexShrink: 0, fontSize: 11, fontWeight: 500, paddingRight: 10, textAlign: "right", color: c.light }}>
                    <span style={{ display: "inline-block", width: 8, height: 8, background: c.color, borderRadius: 2, marginRight: 4, verticalAlign: "middle" }} />
                    {isEn ? c.labelEn : c.label}
                  </div>
                  <div style={{ position: "relative", flex: 1, height: 26, minHeight:26,maxHeight:26,overflow:'hidden',background: "var(--neutral-alpha-weak)", borderRadius: 3 }}>
                    {years.map(y => (
                      <div key={y} style={{ position: "absolute", left: `${((y - SY) * 12 / TM * 100).toFixed(1)}%`, top: 0, bottom: 0, width: 1, background: "var(--neutral-alpha-weak)", pointerEvents: "none" }} />
                    ))}
                    <div style={{ position: "absolute", left: percent(nowOff), top: -3, bottom: -3, width: 2, background: "#E24B4A", borderRadius: 1, zIndex: 4, pointerEvents: "none" }}>
                      <span style={{ position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)", fontSize: 9, color: "#E24B4A", fontWeight: 500, whiteSpace: "nowrap" }}>{isEn ? "Now" : "현재"}</span>
                    </div>
                    {acts.map((a, i) => (
                      <div key={i} onClick={() => setActive(active === a ? null : a)} title={isEn ? a.en : a.t} style={{
                        position: "absolute", left: percent(mo(a.sy, a.sm)), width: span(mo(a.sy, a.sm), mo(a.ey, a.em)),
                        top: 2, height: 22, background: c.color, borderRadius: 3, cursor: "pointer",
                        zIndex: acts.length - i, opacity: acts.length > 1 ? (1 - i * 0.2) : 1,
                        outlineWidth: active === a ? 2 : 0, outlineStyle: "solid", outlineColor: c.light, outlineOffset: 1,
                      }} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        </div>

      {active && (() => {
        const c = catMap[active.c];
        return (
          <div style={{
            marginTop: 12,
            borderTopWidth: "0.5px", borderRightWidth: "0.5px",
            borderBottomWidth: "0.5px", borderLeftWidth: 3,
            borderStyle: "solid",
            borderTopColor: "var(--neutral-alpha-medium)",
            borderRightColor: "var(--neutral-alpha-medium)",
            borderBottomColor: "var(--neutral-alpha-medium)",
            borderLeftColor: c.color,
            borderRadius: "0 10px 10px 0",
            padding: "0.85rem 1rem",
            background: "var(--background-overlay)",
          }}>
            <span style={{ display: "inline-block", padding: "1px 7px", borderRadius: 20, background: `${c.color}22`, border: `1px solid ${c.color}55`, fontSize: 10, fontWeight: 500, color: c.light, marginBottom: 6 }}>{isEn ? c.labelEn : c.label}</span>
            <div style={{ fontSize: 14, fontWeight: 500, color: "var(--neutral-on-background-strong)", marginBottom: 2 }}>{isEn ? active.en : active.t}</div>
            <div style={{ fontSize: 11, fontFamily: "monospace", color: "var(--neutral-on-background-weak)", marginBottom: 7 }}>
              {active.sy}.{String(active.sm).padStart(2, "0")} — {active.ey}.{String(active.em).padStart(2, "0")}
            </div>
            <div style={{ fontSize: 12, color: "var(--neutral-on-background-medium)", lineHeight: 1.65 }}>{isEn ? active.dEn : active.d}</div>
            {active.g && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 8 }}>
                {(isEn ? active.gEn : active.g).map(tag => (
                  <span key={tag} style={{ fontSize: 10, padding: "2px 7px", borderRadius: 20, border: `1px solid ${c.color}44`, color: c.light, background: `${c.color}15` }}>{tag}</span>
                ))}
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}

export default function Timeline() {
  const { ref: mRef, style: mStyle } = useFadeIn(0);
  const [now, setNow] = useState<TimelineNow>(INITIAL_NOW);

  useEffect(() => {
    const updateNow = () => setNow(readCurrentSeoulMonth());
    updateNow();
    const interval = window.setInterval(updateNow, 60 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "3.5rem" }}>
      <AlternatingTimeline now={now} />
      <div ref={mRef} style={mStyle}>
        <div style={{ borderTop: "0.5px solid var(--neutral-alpha-weak)", marginBottom: "2rem" }} />
        <DetailedActivities now={now} />
      </div>
    </div>
  );
}