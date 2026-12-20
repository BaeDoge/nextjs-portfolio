// src/components/Timeline.tsx
"use client";
import { useState, useEffect, useRef } from "react";
import { useLocale } from "next-intl";

const SY = 2017, EY = 2027, TM = (EY - SY) * 12;
const mo = (y: number, m: number) => (y - SY) * 12 + (m - 1);
const pc = (o: number) => `${(o / TM * 100).toFixed(2)}%`;
const sp = (s: number, e: number) => `${((e - s) / TM * 100).toFixed(2)}%`;
// "현재" 표시 위치와 진행 중인 항목의 끝 시점. 달이 바뀌면 이 값만 고칩니다.
const NOW_YEAR = 2026, NOW_MONTH = 12;
const YEARS = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];

const CATS = [
  { id: "study", label: "학업", labelEn: "Education", color: "#378ADD", light: "#85B7EB" },
  { id: "res", label: "연구", labelEn: "Research", color: "#7F77DD", light: "#AFA9EC" },
  { id: "intern", label: "인턴십", labelEn: "Internships", color: "#1D9E75", light: "#5DCAA5" },
  { id: "kb", label: "KB국민은행", labelEn: "KB Kookmin Bank", color: "#D85A30", light: "#F0997B" },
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
    c: "res",
    t: "MCL 학부연구생",
    en: "Undergraduate Researcher, Mobile Communication Lab",
    sy: 2020, sm: 11, ey: 2022, em: 2,
    d: "영상처리·의료 IT 연구와 논문 작성 및 학술대회 발표에 참여",
    dEn: "Worked on computer-vision and medical-IT research, including conference paper writing and presentations.",
    g: ["영상처리", "의료 IT", "논문 작성"],
    gEn: ["Computer Vision", "Medical IT", "Paper Writing"],
  },
  {
    c: "intern",
    t: "Qisens AI · ETRI 인턴십",
    en: "AI Internships at Qisens and ETRI",
    sy: 2022, sm: 3, ey: 2022, em: 8,
    d: "Qisens에서 항공 영상 Segmentation을, ETRI에서 PPG/ECG 기반 혈압 추정 모델 연구를 수행",
    dEn: "Worked on aerial-image segmentation at Qisens and PPG/ECG-based blood-pressure estimation research at ETRI.",
    g: ["Semantic Segmentation", "PPG / ECG", "딥러닝"],
    gEn: ["Semantic Segmentation", "PPG / ECG", "Deep Learning"],
  },
  {
    c: "kb",
    t: "KB국민은행 · 금융 AI 서비스 개발·운영",
    en: "KB Kookmin Bank · Financial AI Service Development & Operations",
    sy: 2022, sm: 12, ey: NOW_YEAR, em: NOW_MONTH,
    d: "AI 금융비서부터 챗봇·콜봇, RAG 지식베이스와 학습관리 플랫폼, 화상상담시스템까지 금융 AI 서비스의 개발과 운영을 담당",
    dEn: "Developing and operating financial AI services, from an AI financial assistant to chatbots, callbots, RAG knowledge bases, an AI learning platform, and video consultation.",
    g: ["LLM / RAG", "Backend", "Cloud", "Vision"],
    gEn: ["LLM / RAG", "Backend", "Cloud", "Vision"],
  },
  {
    c: "comp",
    t: "AI·데이터·Vision 공모전",
    en: "AI, Data, and Computer-Vision Competitions",
    sy: 2021, sm: 1, ey: 2024, em: 11,
    d: "30회 이상 도전했고 10건 이상의 수상 실적을 쌓았습니다. 2024년 KB 생성형 AI Agent 경진대회 장려상 포함.",
    dEn: "Participated in more than 30 competitions and received 10+ awards, including an Encouragement Award in KB's 2024 Generative AI Agent Competition.",
    g: ["도전 30+", "수상 10+", "KB AI Agent"],
    gEn: ["30+ Entries", "10+ Awards", "KB AI Agent"],
  },
];

type Act = typeof TIMELINE_ACTS[0];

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
  const isPulse = a.c === "kb" && a.ey === NOW_YEAR && a.em === NOW_MONTH;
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
function AlternatingTimeline() {
  const isEn = useLocale() === "en";
  const catMap = Object.fromEntries(CATS.map(c => [c.id, c]));
  const sorted = [...TIMELINE_ACTS].sort((a, b) => mo(a.sy, a.sm) - mo(b.sy, b.sm));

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

// ── 가로 타임라인 매트릭스 ────────────────────────────────────
function TimelineMatrix() {
  const isEn = useLocale() === "en";
  const [active, setActive] = useState<Act | null>(null);
  const catMap = Object.fromEntries(CATS.map(c => [c.id, c]));
  const rowMap = Object.fromEntries(CATS.map(c => [c.id, TIMELINE_ACTS.filter(a => a.c === c.id)]));
  const nowOff = mo(NOW_YEAR, NOW_MONTH);
  const { ref, style } = useFadeIn(0);

  return (
    <div ref={ref} style={style}>
      <p style={{
        fontSize: 12, fontWeight: 500, fontFamily: "monospace",
        color: "var(--neutral-on-background-weak)",
        letterSpacing: "0.5px", marginBottom: 14, textTransform: "uppercase",
      }}>
        {isEn ? "Timeline Matrix" : "타임라인 매트릭스"}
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
            {YEARS.map(y => (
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
                    {YEARS.map(y => (
                      <div key={y} style={{ position: "absolute", left: `${((y - SY) * 12 / TM * 100).toFixed(1)}%`, top: 0, bottom: 0, width: 1, background: "var(--neutral-alpha-weak)", pointerEvents: "none" }} />
                    ))}
                    <div style={{ position: "absolute", left: pc(nowOff), top: -3, bottom: -3, width: 2, background: "#E24B4A", borderRadius: 1, zIndex: 4, pointerEvents: "none" }}>
                      <span style={{ position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)", fontSize: 9, color: "#E24B4A", fontWeight: 500, whiteSpace: "nowrap" }}>{isEn ? "Now" : "현재"}</span>
                    </div>
                    {acts.map((a, i) => (
                      <div key={i} onClick={() => setActive(active === a ? null : a)} title={isEn ? a.en : a.t} style={{
                        position: "absolute", left: pc(mo(a.sy, a.sm)), width: sp(mo(a.sy, a.sm), mo(a.ey, a.em)),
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
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "3.5rem" }}>
      <AlternatingTimeline />
      <div ref={mRef} style={mStyle}>
        <div style={{ borderTop: "0.5px solid var(--neutral-alpha-weak)", marginBottom: "2rem" }} />
        <TimelineMatrix />
      </div>
    </div>
  );
}