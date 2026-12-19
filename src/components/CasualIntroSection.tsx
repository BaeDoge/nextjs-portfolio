"use client";

import { useLocale } from "next-intl";

const CARDS_KO = [
  {
    emoji: "🏦",
    label: "빠른 실무 경험",
    content:
      "25살에 첫 실무를 시작했고,\nKB국민은행에서 4년간 AI 서비스를 개발·운영했습니다.",
    accent: "#378ADD",
    accentBg: "#E6F1FB",
  },
  {
    emoji: "🤖",
    label: "서비스 규모와 담당 업무",
    content:
      "일 트래픽 5만 건 이상의 KB 챗봇 서비스에서\n영상처리 서버와 학습데이터를 관리·개선하고,\n클라우드 서버 운영을 담당했습니다.",
    accent: "#7F77DD",
    accentBg: "#EEEDFE",
  },
  {
    emoji: "🏆",
    label: "도전과 수상",
    content:
      "공모전과 프로젝트에 30회 이상 도전했고,\n10회 이상 수상한 경험이 있습니다.",
    accent: "#EF9F27",
    accentBg: "#FAEEDA",
  },
  {
    emoji: "🌱",
    label: "넓은 업무 커버리지",
    content:
      "금융,의료,항공 등\n다양한 도메인 및 업무 경험을\n가지고 있습니다.",
    accent: "#D85A30",
    accentBg: "#FAECE7",
  },
];

const CARDS_EN = [
  {
    emoji: "🏦",
    label: "Early Hands-on Experience",
    content:
      "First internship at 25.\nSince 26, I've been building and\noperating AI services at KB Kookmin Bank.",
    accent: "#378ADD",
    accentBg: "#E6F1FB",
  },
  {
    emoji: "🤖",
    label: "Large-scale Customer Service",
    content:
      "On KB chatbot services with more than\n50,000 requests in daily traffic, I managed\nvideo-processing servers, improved training data,\nand handled cloud server operations.",
    accent: "#7F77DD",
    accentBg: "#EEEDFE",
  },
  {
    emoji: "🏆",
    label: "Challenges and Awards",
    content:
      "I took on more than 30 competitions\nand project challenges, and received\n10+ awards along the way.",
    accent: "#EF9F27",
    accentBg: "#FAEEDA",
  },
  {
    emoji: "🌱",
    label: "Broad Technical Coverage",
    content:
      "AI Modeling & LLM\nK8S & Docker\nWeb development\nWorkflow automation —\nalways curious about new technology.",
    accent: "#D85A30",
    accentBg: "#FAECE7",
  },
];

const HEADING = {
  ko: "배승호 미리보기",
  en: "Seung Ho Bae at a glance",
};

export default function CasualIntroSection() {
  const locale = useLocale();
  const isEn = locale === "en";
  const CARDS = isEn ? CARDS_EN : CARDS_KO;

  return (
    <div style={{ width: "100%" }}>
      {/* 섹션 헤더 */}
      <div style={{ marginBottom: 20 }}>
        <p style={{
          fontSize: 15,
          fontWeight: 500,
          color: "var(--neutral-on-background-strong)",
          lineHeight: 1.5,
        }}>
          {isEn ? HEADING.en : HEADING.ko}
        </p>
      </div>

      {/* 카드 그리드 */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: 10,
        width: "100%",
      }}>
        {CARDS.map((card, i) => (
          <div
            key={i}
            style={{
              padding: "1rem 1.1rem",
              borderRadius: 12,
              background: "var(--background-overlay)",
              borderTopWidth: "0.5px",
              borderRightWidth: "0.5px",
              borderBottomWidth: "0.5px",
              borderLeftWidth: 3,
              borderStyle: "solid",
              borderTopColor: "var(--neutral-alpha-medium)",
              borderRightColor: "var(--neutral-alpha-medium)",
              borderBottomColor: "var(--neutral-alpha-medium)",
              borderLeftColor: card.accent,
              transition: "box-shadow 0.15s",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.boxShadow =
                `inset 0 0 0 0.5px ${card.accent}44`;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
            }}
          >
            {/* 라벨 */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              marginBottom: 10,
            }}>
              <span style={{ fontSize: 16 }}>{card.emoji}</span>
              <span style={{
                fontSize: 18,
                fontWeight: 600,
                color: card.accent,
                letterSpacing: "0.2px",
              }}>
                {card.label}
              </span>
            </div>

            {/* 내용 */}
            <p style={{
              fontSize: 16,
              color: "var(--neutral-on-background-medium)",
              lineHeight: 1.75,
              whiteSpace: "pre-line",
              margin: 0,
            }}>
              {card.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
