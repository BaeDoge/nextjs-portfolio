import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";
import { CONTACT_EMAIL } from "./contact";

const person: Person = {
  firstName: "Seung Ho",
  lastName: "Bae",
  name: `Seung Ho Bae`,
  role: "Financial AI Platform Engineer",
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
  headline: <>Financial AI Platform Engineer,<br/>배승호입니다.</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Financial AI Platform Engineer</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          KB Kookmin Bank
        </Text>
      </Row>
    ),
    href: "/work/ai-lms-platform",
  },
  subline: <>
    “Any fool can write code that a computer can understand. Good programmers write code that humans can understand.”
    <br/><br/>
    “컴퓨터가 이해할 수 있는 코드는 누구나 짤 수 있다. 좋은 프로그래머는 사람이 이해할 수 있는 코드를 짠다.”
  </>,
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
        안녕하세요. 2022년 12월 KB국민은행에 입행해 4년째 금융 AI 서비스를 개발·운영하고 있는 배승호입니다.
        <br /><br />
        금융AI센터의 AI 금융비서 프로젝트를 시작으로, 고객용·직원용 챗봇과 콜봇을 통합 관리하는 AI 학습관리 플랫폼을 개발했습니다.
        <br /><br />
        현재는 고객컨택혁신부에서 화상상담 서비스를 담당하며, 고객과 상담직원이 이용하는 영상 시스템을 연결하고 사용 경험을 개선하는 업무를 하고 있습니다.
        <br /><br />
        학부 연구실에서 영상·시계열·의료 데이터 등 다양한 도메인의 모델링을 경험했고, 현재는 사내 온프레미스 LLM과 AI 도구를 활용해 반복적인 레거시 업무를 개선하고 있습니다.
        <br /><br />
        AI 모델 개발뿐 아니라 AWS·Kubernetes 기반 클라우드 운영, 서버 관리, RPA, 챗봇·콜봇 시스템까지 서비스가 실제 업무에 적용되는 과정 전반을 경험했습니다.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "KB국민은행",
        timeframe: "2026.05 — 현재",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="KB" data-org-logo="kb">화상상담시스템 개발·운영</strong><br/>
            고객이 영상으로 상담하며 금융상품에 가입하고 관련 업무를 처리할 수 있도록 서비스 기능을 개발·운영하고 있습니다.
            <br/><br/>
            실명인증 및 신탁 신규 가입 등 별도 영상통화 업무도 함께 운영하며, 고객과 상담직원의 VOC를 반영해 사용 흐름을 개선하고 있습니다.
          </>,
        ],
      },
      {
        company: "KB국민은행",
        timeframe: "2026.04 — 2026.05",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="KB" data-org-logo="kb">고객용 챗봇 생성형 AI 전환</strong><br/>
            기존 ML 챗봇을 생성형 AI Agent 구조로 전환하며, 상품설명서·약관 기반 RAG 지식베이스 구축과 Agent 답변 품질 평가를 담당했습니다.
          </>,
        ],
      },
      {
        company: "KB국민은행",
        timeframe: "2025.06 — 2026.03",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="KB" data-org-logo="kb">AI 학습관리 플랫폼 개발</strong><br/>
            고객용·직원용 챗봇과 콜봇의 학습데이터 및 운영 이력을 통합 관리하는 사내 플랫폼을 개발했습니다.
            <br/><br/>
            2인 개발 프로젝트에서 데이터 모델, REST API, 운영 화면, 클라우드 인프라 등 주요 기능을 맡았습니다. 질의 분석과 Fallback 관리, ML·생성형 챗봇 답변 비교 기능을 추가했으며, 운영 담당 인원은 14명에서 7명으로 줄었습니다.
          </>,
        ],
      },
      {
        company: "KB국민은행",
        timeframe: "2022.12 — 2024.09",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="KB" data-org-logo="kb">AI 금융비서 개발·운영</strong><br/>
            실사 아바타 기반 AI 금융비서의 영상처리 서버와 NLP·Vision·Hub 서버 운영, 학습데이터 관리·개선을 담당했습니다.
            <br/><br/>
            AWS EKS·Kubernetes를 운영하고 Lambda 스케줄링과 HPA를 적용해 클라우드 운영 비용을 30% 절감했습니다. Unreal Engine과 NVIDIA Audio2Face를 활용한 가상 상담원 PoC도 수행했습니다.
          </>,
        ],
      },
      {
        company: "연구·인턴 경험",
        timeframe: "2020.11 — 2022.08",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="YU" data-org-logo="yu">영남대학교 MCL 학부연구원 | 2020.11 — 2022.02</strong><br/>
            영상처리·의료 IT 분야 연구와 논문 작성, 학술대회 발표에 참여했습니다.
          </>,
          <>
            <strong data-experience-title data-org-mark="Q" data-org-logo="q">Qisens AI 인턴 | 2022.03 — 2022.06</strong><br/>
            항공 영상 Segmentation 모델 개발·최적화와 그림자 제거 모델을 활용한 전처리 개선을 수행했습니다.
          </>,
          <>
            <strong data-experience-title data-org-mark="ETRI" data-org-logo="etri">ETRI 연구 인턴 | 2022.07 — 2022.08</strong><br/>
            PPG·ECG 기반 혈압 추정과 Multi-Camera Calibration, Multi-Person Skeleton Detection 연구를 수행했습니다.
          </>,
        ],
      },
      {
        company: "대내외 활동",
        timeframe: "2026.07 — 2026.08",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="KB" data-org-logo="kb">KB IT’s Your Life 7기 멘토링</strong><br/>
            교육 과정 참여자 대상 멘토링을 수행했습니다.
          </>,
        ],
      },
      {
        company: "대내외 활동",
        timeframe: "2025.01 — 2025.12",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="KB" data-org-logo="kb">ECHO 기업 청년 사회공헌활동</strong><br/>
            KB국민은행 기업 청년 사회공헌활동에 참여했습니다.
          </>,
        ],
      },
      {
        company: "대내외 활동",
        timeframe: "2023.03 — 2024.10",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="YU" data-org-logo="yu">취업선배 멘토링 · AI 강의 멘토링</strong><br/>
            영남대학교 취업선배 멘토링과 한양대학교 AI 강의 멘토링에 참여했습니다.
          </>,
        ],
      },
      {
        company: "대내외 활동",
        timeframe: "2020.02 — 2022.02",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="GS" data-org-logo="gyeongsan">경산시 청년정책참여단</strong><br/>
            청년정책 관련 회의에 참여하고 정책 의견을 제안했습니다.
          </>,
        ],
      },
      {
        company: "대내외 활동",
        timeframe: "2020.03 — 2022.11",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="YU" data-org-logo="yu">하나테크놀러지 교외근로</strong><br/>
            대학 부속 전산지원 기업에서 교외근로를 수행했습니다.
          </>,
        ],
      },
      {
        company: "병역",
        timeframe: "2018.02 — 2019.10",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="ARMY">육군 병장 만기전역</strong><br/>
            3개월 조기진급 후 만기전역했습니다.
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
            MCL 학부연구원 · 학술대회 논문 작성 및 발표 경험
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
            <strong>LLM, RAG, AI Agent, Computer Vision</strong><br/>
            PyTorch, TensorFlow, Transformers, Hugging Face, LangChain, FAISS, OpenCV, YOLO
          </>
        ),
        images: [],
      },
      {
        title: "Backend & Web",
        description: (
          <>
            <strong>Python, FastAPI, REST API</strong><br/>
            Flask, JavaScript, TypeScript, Next.js, React, HTMX, C++
          </>
        ),
        images: [],
      },
      {
        title: "Cloud & DevOps",
        description: (
          <>
            <strong>AWS, Kubernetes, Docker</strong><br/>
            Linux, Nginx, Jenkins, GitLab, Argo CD, Harbor, SonarQube, RPA
          </>
        ),
        images: [],
      },
      {
        title: "Data & Monitoring",
        description: (
          <>
            <strong>MySQL, Redis, MongoDB</strong><br/>
            Prometheus, Grafana, Weights & Biases, Tableau, Plotly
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
