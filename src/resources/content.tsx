import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";
import { CONTACT_EMAIL } from "./contact";

const person: Person = {
  firstName: "Seung Ho",
  lastName: "Bae",
  name: `Seung Ho Bae`,
  role: "AI Platform Engineer",
  avatar: "/images/avatar.jpg",
  avatar_wide: "/images/avatar_wide.jpg",
  email: CONTACT_EMAIL,
  location: "Asia/Seoul", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Korean"], // optional: Leave the array empty if you don't want to display languages
};

// 구독 폼은 블로그 하단의 BlogFooterWidget(Supabase 저장)을 사용합니다.
// 아래 항목은 Mailchimp 컴포넌트용 설정이며 사용하지 않아 비활성화했습니다.
const newsletter: Newsletter = {
  display: false,
  title: <>새 글 알림</>,
  description: <>새 기술 글이 올라오면 이메일로 알려드립니다.</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/BaeDoge",
    essential: false,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/seung-ho-bae-7392b7282/",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/cl0ge/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>금융권 AI Platform Engineer,<br/>배승호입니다.</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">AI Platform Engineer</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          KB Kookmin Bank
        </Text>
      </Row>
    ),
    href: "/work/ai-lms-platform",
  },
  subline: <>KB국민은행에서 챗봇·RAG·영상상담 등 금융 AI 서비스의 개발과 운영을 맡고 있습니다.</>,
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `KB국민은행에서 금융 AI 서비스를 개발·운영하는 ${person.role} ${person.name}의 경력과 프로젝트를 소개합니다.`,
  tableOfContent: {
    display: true,
    subItems: true,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: `mailto:${CONTACT_EMAIL}?subject=포트폴리오 보고 연락드립니다.`,
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        <strong>KB국민은행 고객컨택혁신부</strong>에서 Python 기반의 챗봇·콜봇과 비대면 금융 AI 서비스를 개발하고 운영하고 있습니다.
        <br /><br />
        고객용·직원용 챗봇과 콜봇의 학습 데이터 및 운영 정보를 통합하는 AI 학습관리 플랫폼을 개발했습니다. 공통 온톨로지 구조와 질의 분석 기능을 설계했고, 생성형 챗봇 전환 이후에는 기존 ML 챗봇과 생성형 챗봇의 답변을 같은 질의 기준으로 비교할 수 있는 검증 기능을 추가했습니다.
        <br /><br />
        금융 문서 처리 과정에서 기존 파서가 표와 이미지 정보를 충분히 읽지 못하는 문제를 개선하기 위해 Qwen3-VL 기반 파서를 개발했습니다. 이 파서는 복잡한 표와 이미지가 포함된 일부 문서에 적용했고, 그 외 문서는 기존 솔루션과 Azure API 등 별도 처리 경로를 함께 사용해 5천 건이 넘는 문서의 지식베이스 구축을 지원했습니다. 현재는 KB 화상상담시스템과 관련 영상통화 인증 업무의 개발 및 운영을 맡고 있습니다.
        <br /><br />
        <span style={{
          display: "block",
          marginTop: "4px",
          paddingLeft: "14px",
          borderLeft: "2px solid var(--neutral-alpha-medium)",
          fontSize: "0.88em",
          lineHeight: 1.8,
          color: "var(--neutral-on-background-weak)"
        }}>
          I&apos;m an AI Platform Engineer at KB Kookmin Bank. My work includes chatbot operations, AI evaluation, document parsing, and video-consultation services.
        </span>
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "KB국민은행 (2022.12 — 현재)",
        timeframe: "2026.05 — 현재",
        role: "AI Platform Engineer | 고객컨택혁신부 대리",
        achievements: [
          <>
            <strong data-experience-title>KB 화상상담시스템 신규 기능 개발·운영</strong><br/>
            비대면 영상상담을 통한 금융상품 가입과 관련 금융서비스 제공 채널의 신규 기능 개발 및 운영을 담당합니다. 실명인증 영상통화와 신탁 신규 영상통화 시스템도 별도로 운영하며, 고객과 현업 직원의 VOC를 반영해 기능을 개선합니다.
          </>,
        ],
      },
      {
        company: "KB국민은행 (2022.12 — 현재)",
        timeframe: "2026.04 — 2026.05",
        role: "AI Platform Engineer | 고객컨택혁신부 대리",
        achievements: [
          <>
            <strong data-experience-title>고객용 챗봇 생성형 AI 전환</strong><br/>
            BERT 기반 의도 분류와 사전 정의 답변을 사용하던 기존 ML 챗봇을 생성형 AI Agent 구조로 전환하는 프로젝트에서 Agent 개발, 상품설명서·약관 등 주제별 RAG 지식베이스와 임베딩 구축, 응답 성능평가를 담당했습니다. Qwen3-VL 파서는 복잡한 표와 이미지가 포함된 일부 문서에 적용했고, 나머지 문서는 기존 솔루션과 별도 파싱 경로를 함께 사용했습니다.
            <br/><br/>
            <span>참고 지표: 2022년 9월 자료 기준 KB스타뱅킹 고객용 챗봇 트래픽 약 5만 건. 이는 생성형 AI 전환 이전 서비스의 이용 규모에 대한 당시 참고 지표이며, 본 프로젝트의 개발 성과 수치와는 구분합니다.</span>
          </>,
        ],
      },
      {
        company: "KB국민은행 (2022.12 — 현재)",
        timeframe: "2025.06 — 2026.03",
        role: "AI Platform Engineer | 고객컨택혁신부 대리",
        achievements: [
          <>
            <strong data-experience-title>AI 학습관리 플랫폼 개발</strong><br/>
            고객용·직원용 챗봇과 콜봇의 학습데이터 및 운영 작업을 통합 관리하는 사내 플랫폼을 개발했습니다. 후배 개발자 1명과 진행한 2인 프로젝트에서 핵심 개발 대부분을 담당했으며, 공통 온톨로지, REST API, 웹 UI, 데이터 처리·분석 기능과 클라우드 인프라를 구현했습니다.
            <br/><br/>
            질의 유형·급증 질의·Fallback 분석을 제공하고, 생성형 챗봇 전환 이후에는 동일 질의 기준으로 기존 ML 챗봇과 생성형 챗봇의 답변을 비교하는 검증 기능을 추가했습니다. 운영 인력은 14명에서 7명으로 줄어드는 데 기여했습니다.
          </>,
        ],
      },
      {
        company: "KB국민은행 (2022.12 — 현재)",
        timeframe: "2022.12 — 2024.09",
        role: "AI Platform Engineer | 금융AI센터 대리",
        achievements: [
          <>
            <strong data-experience-title>실사 아바타 기반 AI 금융비서 개발·운영</strong><br/>
            실사 아바타 기반 대고객 AI 금융비서의 영상처리 서버와 NLP·Vision·Hub 서버 운영 및 유지보수, 학습데이터 관리·개선, AWS EKS·Kubernetes 기반 클라우드 운영을 담당했습니다.
            <br/><br/>
            Lambda 스케줄링과 HPA를 적용해 클라우드 운영 비용을 30% 절감하고, 내부 개발·배포 흐름을 지원하는 DevOps 및 CI/CD 스크립트를 개발했습니다. Unreal Engine과 NVIDIA Audio2Face 기반 가상 상담원 아바타 PoC도 수행했습니다.
          </>,
        ],
      },
      {
        company: "영남대학교 (Yeungnam University)",
        timeframe: "2017.03 — 2023.02",
        role: "정보통신공학과 | 학부 연구 및 인턴 경험",
        achievements: [
          <>
            <strong data-experience-title>MCL 학부연구원 및 연구 프로젝트 | 2020.11 — 2022.02</strong><br/>
            ADHD 의심군 분류 모델, 배관 손상 위치 추정 등 AI·영상처리 연구에 참여하고 학술대회 발표 및 논문 작성에 기여했습니다.
          </>,
          <>
            <strong data-experience-title>Qisens AI | AI 인턴 | 2022.03 — 2022.06</strong><br/>
            항공 영상 객체 Segmentation 모델 개발·최적화와 그림자 제거 모델을 활용한 영상 전처리 개선을 수행했습니다.
          </>,
          <>
            <strong data-experience-title>한국전자통신연구원(ETRI) | 연구 인턴 | 2022.07 — 2022.08</strong><br/>
            PPG·ECG 생체신호 기반 혈압 추정 모델과 Multi-Camera Calibration, Multi-Person Skeleton Detection 연구를 수행했습니다.
          </>,
        ],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "영남대학교 (Yeungnam University)",
        description: (
          <>
            정보통신공학과 학사 졸업 2017.03 – 2023.02 · 전공 GPA <strong>4.46 / 4.5</strong><br/>
            전체 GPA 4.21 / 4.5<br />
            전액장학금 (Full-ride scholarship)<br />
            MCL 학부연구원 · 학회 논문 작성 및 학술대회 참여 경험<br /><br />
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "AI & Machine Learning",
        description: (
          <>
            <strong>LLM, RAG, AI Agent</strong>, Computer Vision
            <br />
            PyTorch, TensorFlow, NLP pipelines, OpenCV and model evaluation.
          </>
        ),
        images: [],
      },
      {
        title: "Backend & Full Stack",
        description: (
          <>
            <strong>Python (Flask, FastAPI)</strong>, JavaScript / Next.js, React, HTMX
            <br />
            REST API design, MySQL, MongoDB and Shell scripting.
          </>
        ),
        images: [],
      },
      {
        title: "Cloud & Infrastructure",
        description: (
          <>
            <strong>AWS (EC2, S3, EKS), Kubernetes</strong>, Docker
            <br />
            CI/CD pipelines, Linux operations and DevOps practices.
          </>
        ),
        images: [],
      },
    ],
  },
  awards: {
    display: true,
    title: "Awards",
    items: [
      { title: "KB RDA Agent 개발 경진대회", award: "우수상", year: "2025", org: "KB국민은행" },
      { title: "AI Agent 개발 경진대회", award: "장려상", year: "2024", org: "KB Kookmin Bank" },
      { title: "임베디드 SW 경진대회", award: "아크데이타 대표이사상", year: "2021", org: "아크데이타" },
      { title: "SK AI Challenge for Our Society", award: "3위", year: "2021", org: "SK" },
      { title: "KB국민은행 AI Challenge", award: "우수상", year: "2021", org: "KB Kookmin Bank",},
      { title: "경상북도 공공데이터 AI 공모전", award: "우수상", year: "2021", org: "경상북도" },
      { title: "해양경찰 데이터 활용 공모전", award: "우수상", year: "2021", org: "해양경찰청" },
      { title: "영남대학교 IoT 경진대회", award: "최우수상", year: "2021", org: "영남대학교" },
      { title: "경찰청 인권영화제 공모전", award: "우수상", year: "2021", org: "경찰청" },
      { title: "AI Speaker 데이터분석 경진대회", award: "Creativity상", year: "2021", org: "산업통상자원부" },
      { title: "인공지능 학습용 데이터 활용 공모전", award: "입상", year: "2021", org: "과학기술정보통신부" },
      { title: "청소년 안전문화 콘텐츠 공모전", award: "우수상", year: "2021", org: "경상북도" },
    ],
  },

  publications: {
    display: false,
    title: "Study",
    items: [
      {
        title: "STM 이용 확대를 위한 신기술 활용 방안",
        venue: "한국지능정보시스템학회",
        year: "2023",
        description: "STM 활용 확대를 위한 신기술 적용 방안 제안",
      },
      {
        title: "PPG 기반 딥러닝 혈압 추정 연구",
        venue: "한국통신학회 (KCA)",
        year: "2022",
        description: "PPG 신호의 형태·Time-Domain 특징을 활용한 혈압 추정 딥러닝 모델",
      },
      {
        title: "비접촉 광학식 주행거리계를 이용한 배관 손상 위치 추정",
        venue: "한국통신학회 (KCA)",
        year: "2022",
        description: "광학 센서 기반 배관 내부 손상 탐지 알고리즘",
      },
      {
        title: "딥러닝 기반 양치질 습관 분석 시스템 (우수논문상)",
        venue: "대한임베디드공학회 추계학술대회",
        year: "2021",
        description: "비전 센서로 양치 방향·미흡 부위를 실시간 분석하는 시스템",
      },
      {
        title: "ADHD Prediction using VibraImage Technology",
        venue: "대한임베디드공학회",
        year: "2022",
        description: "영상 기반 안면 움직임으로 아동 ADHD 의심군을 분류하는 딥러닝 모델",
      },
      {
        title: "세그멘테이션 기반 항공사진 분석 모델 최적화",
        venue: "대한임베디드공학회",
        year: "2022",
        description: "항공 영상에서 도로·주차장 분할 세그멘테이션 모델 최적화 연구",
      },
    ],
  },
};
const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: `Blogs – ${person.name}`,
  description: `Read what ${person.name} has been up to recently`,
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,

  images: [
    // KB 활동
    { src: "/projects/kb-ai-challenge/activity-1.jpg", alt: "KB AI Challenge1", orientation: "horizontal" },
    // 공모전
    { src: "/projects/sk-ai-challenge/sk-challenge.jpg",   alt: "SK AI Challenge", orientation: "horizontal" },
    { src: "/projects/embedded-sw/activity.jpg",        alt: "임베디드SW 경진대회", orientation: "horizontal" },
    // 연구 / 인턴
    { src: "/projects/etri-intern/ppg-research.jpg",    alt: "ETRI PPG 혈압 연구", orientation: "horizontal" },
    { src: "/projects/dongrami/activity.jpg",        alt: "공모전 발표", orientation: "horizontal" },
    { src: "/projects/adhd-research/activity.jpg",        alt: "학회 발표", orientation: "vertical" },
    // 활동
    // 스토리
    { src: "/story/story-2.jpg",                        alt: "대한임베디드공학회 ISET 2021 학회 포스터 발표", orientation: "vertical" },
    { src: "/story/story-3.png",                        alt: "임베디드 시스템 프로젝트 발표 (초음파 센서 기반 칫솔 사용 감지)", orientation: "horizontal" },
    { src: "/story/prj2.jpg",                        alt: "지하철 혼잡도 예측 프로젝트 발표", orientation: "horizontal" },
    { src: "/story/kb1.jpg",                        alt: "KB국민은행 제3회 A.I. Challenge 수상", orientation: "vertical" },
    { src: "/story/kb2.jpg",                        alt: "KB AI Challenge 결선 발표 무대 (팀 SteaM다리미)", orientation: "horizontal" },
    { src: "/story/kb3.jpg",                        alt: "KB AI Challenge 결선 발표 현장", orientation: "horizontal" },
  ]
};

export { person, social, newsletter, home, about, blog, work, gallery };
