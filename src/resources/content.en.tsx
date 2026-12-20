// src/resources/content.en.tsx
//
// 영어 버전 콘텐츠.
// 한국어 원본(content.tsx)을 spread로 가져온 뒤, 한국어가 들어있던 필드만 영어로 덮어씁니다.
// 구조(display 플래그, 이미지 경로 등)는 원본을 그대로 재사용하므로
// 원본에서 항목을 추가하면 영어판에도 자동 반영되고, 번역만 여기서 덧씌우면 됩니다.
import { Person, About, Home, Gallery } from "@/types";
import { person, about, home, gallery } from "./content";
import { CONTACT_EMAIL } from "./contact";

export const personEn: Person = {
  ...person,
  role: "Financial AI Platform Engineer",
};

export const homeEn: Home = {
  ...home,
  subline: "I connect AI with real services and make complex operations simpler.",
  headline: (
    <>
      Financial AI Platform Engineer,
      <br />
      building AI services for finance.
    </>
  ),
};

export const aboutEn: About = {
  ...about,
  description: "Financial AI Platform Engineer at KB Kookmin Bank, building AI services and operational platforms.",
  calendar: {
    ...about.calendar,
    link: `mailto:${CONTACT_EMAIL}?subject=Reaching out after seeing your portfolio`,
  },
  intro: {
    ...about.intro,
    description: (
      <>
        Hello, I’m Seung Ho Bae. I joined KB Kookmin Bank after graduating from university in 2022, and have been working on financial AI services for four years.
        <br /><br />
        I started with the AI Financial Assistant project at the Financial AI Center. After that, I built an AI learning management platform that brings together training data and operations for customer and employee chatbots and callbots.
        <br /><br />
        I now work on video consultation services in the Customer Contact Innovation Department, connecting video systems used by customers and advisors and improving their experience.
        <br /><br />
        My AI background began in an undergraduate research lab, where I worked on modeling across computer vision, time-series, and medical data. I also use on-premises LLMs and AI tools to improve repetitive legacy workflows inside the bank.
        <br /><br />
        Alongside AI development, I have hands-on experience with AWS and Kubernetes, server operations, RPA, and chatbot and callbot systems.
      </>
    ),
  },
  work: {
    ...about.work,
    title: "Work Experience",
    experiences: [
      {
        company: "KB Kookmin Bank (Dec 2022 — Present)",
        timeframe: "May 2026 — Present",
        role: "AI Platform Engineer | Customer Contact Innovation Dept. (Senior Associate)",
        achievements: [
          <>
            <strong data-experience-title>KB Video Consultation System — Development and Operations</strong>
            <br />
            Develop and operate new features for the remote video-consultation channel, which supports financial-product subscriptions and related services. The scope also includes separate video-call workflows for real-name verification and new trust subscriptions, with service improvements based on customer and frontline feedback.
          </>,
        ],
      },
      {
        company: "KB Kookmin Bank (Dec 2022 — Present)",
        timeframe: "Apr 2026 — May 2026",
        role: "AI Platform Engineer | Customer Contact Innovation Dept. (Senior Associate)",
        achievements: [
          <>
            <strong data-experience-title>Generative AI Transition for the Customer Chatbot</strong>
            <br />
            Contributed to the transition from the previous BERT-based intent-classification ML chatbot with predefined answers to a generative AI Agent. My work covered Agent development, RAG knowledge-base and embedding construction for product documents and terms, and response evaluation. The Qwen3-VL parser was applied to selected documents containing complex tables and images; other documents used the existing solution and separate parsing paths.
            <br/><br/>
            <span>Historical service metric: materials from September 2022 reported approximately 50,000 traffic events for the customer chatbot in KB Star Banking. This is a historical usage reference for the earlier service, not a performance metric from my 2026 generative-AI project.</span>
          </>,
        ],
      },
      {
        company: "KB Kookmin Bank (Dec 2022 — Present)",
        timeframe: "Jun 2025 — Mar 2026",
        role: "AI Platform Engineer | Customer Contact Innovation Dept. (Senior Associate)",
        achievements: [
          <>
            <strong data-experience-title>AI Learning Management Platform</strong>
            <br />
            Built an internal platform to manage training data and operational workflows across customer chatbots, employee chatbots, and callbots. In a two-person project with one junior developer, I handled most of the core implementation across the shared ontology, REST APIs, web interface, data processing and analytics, and cloud infrastructure.
            <br/><br/>
            Added query-type, query-spike, and fallback analysis, followed by a response-verification feature to compare legacy ML chatbot answers with generative chatbot answers against the same queries. The operating team was reduced from 14 to 7 members during the platform's adoption.
          </>,
        ],
      },
      {
        company: "KB Kookmin Bank (Dec 2022 — Present)",
        timeframe: "Dec 2022 — Sep 2024",
        role: "AI Platform Engineer | Financial AI Center (Senior Associate)",
        achievements: [
          <>
            <strong data-experience-title>Photorealistic Avatar-based AI Financial Assistant</strong>
            <br />
            Operated and maintained video-processing, NLP, Vision, and Hub servers for a customer-facing avatar-based AI financial assistant. Managed and improved training data and operated cloud infrastructure on AWS EKS and Kubernetes.
            <br/><br/>
            Reduced cloud operating costs by 30% through Lambda scheduling and HPA, and developed DevOps and CI/CD scripts. Also contributed to a virtual-consultant avatar PoC using Unreal Engine and NVIDIA Audio2Face.
          </>,
        ],
      },
      {
        company: "University Years — Research & Internships",
        timeframe: "Mar 2017 — Feb 2023",
        role: "Yeungnam University | B.S. Information & Communication Engineering",
        achievements: [
          <>
            <strong data-experience-title>MCL Undergraduate Researcher and Research Projects | Nov 2020 — Feb 2022</strong>
            <br />
            Participated in AI and computer-vision research, including an ADHD-suspected-group classification model and pipe-damage localisation, and contributed to academic conference presentations and papers.
          </>,
          <>
            <strong data-experience-title>Qisens AI | AI Engineering Intern | Mar 2022 — Jun 2022</strong>
            <br />
            Developed and optimised an aerial-image segmentation model and improved image preprocessing using a shadow-removal model.
          </>,
          <>
            <strong data-experience-title>Electronics and Telecommunications Research Institute (ETRI) | Research Intern | Jul 2022 — Aug 2022</strong>
            <br />
            Worked on blood-pressure estimation using PPG and ECG biosignals, as well as multi-camera calibration and multi-person skeleton detection.
          </>,
        ],
      },
    ] as any,
  },
  studies: {
    ...about.studies,
    title: "Education",
    institutions: [
      {
        name: "Yeungnam University",
        description: (
          <>
            B.S. in Information & Communication Engineering, Mar 2017 – Feb 2023
            <br />
            GPA 4.46 / 4.5 (Major) · 4.21 / 4.5 (Overall) · Full-ride scholarship
            <br />
            Undergraduate researcher at Mobile Communication Lab (MCL), with experience in conference paper writing and academic presentations.
          </>
        ),
      },
    ],
  },
  technical: {
    ...about.technical,
    title: "Technical Skills",
    skills: [
      {
        title: "AI & Machine Learning",
        description: <><strong>LLM, RAG, AI Agent, Computer Vision</strong><br/>PyTorch, TensorFlow, Transformers, Hugging Face, LangChain, FAISS, OpenCV, YOLO</>,
        images: [],
      },
      {
        title: "Backend & Web",
        description: <><strong>Python, FastAPI, REST API</strong><br/>Flask, JavaScript, TypeScript, Next.js, React, HTMX, C++</>,
        images: [],
      },
      {
        title: "Cloud & DevOps",
        description: <><strong>AWS, Kubernetes, Docker</strong><br/>Linux, Nginx, Jenkins, GitLab, Argo CD, Harbor, SonarQube, RPA</>,
        images: [],
      },
      {
        title: "Data & Monitoring",
        description: <><strong>MySQL, Redis, MongoDB</strong><br/>Prometheus, Grafana, Weights & Biases, Tableau, Plotly</>,
        images: [],
      },
    ],
  },
  awards: {
    ...about.awards,
    title: "Awards",
    items: [
      { title: "KB RDA Agent Development Competition", award: "Excellence Award", year: "2025", org: "KB Kookmin Bank" },
      { title: "AI Agent Development Competition", award: "Encouragement Award", year: "2024", org: "KB Kookmin Bank" },
      { title: "Embedded Software Competition", award: "Arcdata CEO Award", year: "2021", org: "Arcdata" },
      { title: "SK AI Challenge for Our Society", award: "3rd Place", year: "2021", org: "SK" },
      { title: "KB Kookmin Bank AI Challenge", award: "Excellence Award", year: "2021", org: "KB Kookmin Bank" },
      { title: "Gyeongsangbuk-do Public Data AI Competition", award: "Excellence Award", year: "2021", org: "Gyeongsangbuk-do" },
      { title: "Korea Coast Guard Data Utilisation Competition", award: "Excellence Award", year: "2021", org: "Korea Coast Guard" },
      { title: "Yeungnam University IoT Competition", award: "Grand Prize", year: "2021", org: "Yeungnam University" },
      { title: "National Police Agency Human Rights Film Competition", award: "Excellence Award", year: "2021", org: "National Police Agency" },
      { title: "AI Speaker Data Analysis Competition", award: "Creativity Award", year: "2021", org: "Ministry of Trade, Industry and Energy" },
      { title: "AI Training Data Utilisation Competition", award: "Finalist", year: "2021", org: "Ministry of Science and ICT" },
      { title: "Youth Safety Culture Content Competition", award: "Excellence Award", year: "2021", org: "Gyeongsangbuk-do" },
    ],
  } as any,
  publications: {
    ...about.publications,
    items: [
      { title: "New Technology Utilisation to Expand the Use of STM", venue: "Korea Intelligent Information Systems Society", year: "2023", description: "Proposal for applying new technologies to expand STM adoption." },
      { title: "Deep Learning-based Blood Pressure Estimation using PPG", venue: "KICS (Korea Institute of Communications and Information Sciences)", year: "2022", description: "A deep-learning model estimating blood pressure from PPG morphology and time-domain features." },
      { title: "Pipe Damage Localisation using a Non-contact Optical Odometer", venue: "KICS", year: "2022", description: "An optical-sensor-based algorithm for detecting damage inside pipes." },
      { title: "Brushing Habit Analysis System Based on Deep Learning (Best Paper Award)", venue: "IEIE Autumn Conference", year: "2021", description: "A system analysing brushing direction and missed areas in real time with a vision sensor." },
      { title: "ADHD Prediction using Vibration Motor Technology", venue: "IEIE", year: "2022", description: "A deep-learning model classifying suspected childhood ADHD from video-based facial movement." },
      { title: "Optimisation of Segmentation-based Aerial Photo Analysis Models", venue: "IEIE", year: "2022", description: "Optimisation research on segmenting roads and parking areas in aerial imagery." },
    ],
  } as any,
};

const GALLERY_ALT_EN: Record<string, string> = {
  "/projects/embedded-sw/activity.jpg": "Embedded Software Competition",
  "/projects/etri-intern/ppg-research.jpg": "ETRI PPG blood pressure research",
  "/projects/dongrami/activity.jpg": "Competition presentation",
  "/projects/adhd-research/activity.jpg": "Conference presentation",
  "/story/story-2.jpg": "Poster presentation at IEIE ISET 2021",
  "/story/story-3.png": "Embedded systems project presentation (ultrasonic toothbrush-use detection)",
  "/story/prj2.jpg": "Subway congestion prediction project presentation",
  "/story/kb1.jpg": "Award at the 3rd KB Kookmin Bank A.I. Challenge",
  "/story/kb2.jpg": "KB AI Challenge final stage presentation (Team SteaM다리미)",
  "/story/kb3.jpg": "KB AI Challenge finals venue",
};

export const galleryEn: Gallery = {
  ...gallery,
  images: gallery.images.map((img) => ({
    ...img,
    alt: GALLERY_ALT_EN[img.src] ?? img.alt,
  })),
};
