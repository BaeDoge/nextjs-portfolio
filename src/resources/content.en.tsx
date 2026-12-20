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
  subline: "“Any fool can write code that a computer can understand. Good programmers write code that humans can understand.”",
  headline: (
    <>
      Financial AI Platform Engineer,
      <br />
      Seung Ho Bae.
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
        Hello, I’m Seung Ho Bae. I joined KB Kookmin Bank in December 2022 and am now in my fourth year working on financial AI services.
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
        company: "KB Kookmin Bank",
        timeframe: "May 2026 — Present",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="KB" data-org-logo="kb">Video Consultation System — Development & Operations</strong><br/>
            Develop and operate features for video consultations that support financial-product subscriptions and related customer services.
            <br/><br/>
            The scope also includes separate video-call workflows for real-name verification and new trust subscriptions, with improvements based on feedback from customers and frontline advisors.
          </>,
        ],
      },
      {
        company: "KB Kookmin Bank",
        timeframe: "Apr 2026 — May 2026",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="KB" data-org-logo="kb">Generative AI Transition for the Customer Chatbot</strong><br/>
            Contributed to the transition from the legacy ML chatbot to a generative AI Agent, building RAG knowledge bases from product documents and terms and evaluating Agent responses.
          </>,
        ],
      },
      {
        company: "KB Kookmin Bank",
        timeframe: "Jun 2025 — Mar 2026",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="KB" data-org-logo="kb">AI Learning Management Platform</strong><br/>
            Built an internal platform to manage training data and operational records across customer chatbots, employee chatbots, and callbots.
            <br/><br/>
            In a two-person project, I handled key parts of the data model, REST APIs, operations interface, and cloud infrastructure. I added query analysis, fallback management, and response comparison between ML and generative chatbots. The operations team decreased from 14 people to 7.
          </>,
        ],
      },
      {
        company: "KB Kookmin Bank",
        timeframe: "Dec 2022 — Sep 2024",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="KB" data-org-logo="kb">AI Financial Assistant — Development & Operations</strong><br/>
            Operated the video-processing, NLP, Vision, and Hub servers for an avatar-based AI financial assistant, and maintained and improved its training data.
            <br/><br/>
            Managed AWS EKS and Kubernetes. Applied Lambda scheduling and HPA to reduce cloud operating costs by 30%, and built a virtual-consultant PoC with Unreal Engine and NVIDIA Audio2Face.
          </>,
        ],
      },
      {
        company: "Research & Internship Experience",
        timeframe: "Nov 2020 — Aug 2022",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="YU" data-org-logo="yu">Undergraduate Researcher, Yeungnam University MCL | Nov 2020 — Feb 2022</strong><br/>
            Participated in computer-vision and medical-IT research, including conference paper writing and presentations.
          </>,
          <>
            <strong data-experience-title data-org-mark="Q" data-org-logo="q">AI Intern, Qisens | Mar 2022 — Jun 2022</strong><br/>
            Developed and optimised aerial-image segmentation models and improved preprocessing with a shadow-removal model.
          </>,
          <>
            <strong data-experience-title data-org-mark="ETRI" data-org-logo="etri">Research Intern, ETRI | Jul 2022 — Aug 2022</strong><br/>
            Worked on blood-pressure estimation using PPG and ECG, multi-camera calibration, and multi-person skeleton detection.
          </>,
        ],
      },
      {
        company: "External Activities",
        timeframe: "Jul 2026 — Aug 2026",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="KB" data-org-logo="kb">KB IT’s Your Life — 7th Cohort Mentor</strong><br/>
            Mentored participants in the training programme.
          </>,
        ],
      },
      {
        company: "External Activities",
        timeframe: "Jan 2025 — Dec 2025",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="KB" data-org-logo="kb">ECHO Corporate Youth Social Contribution Programme</strong><br/>
            Participated in KB Kookmin Bank’s youth social-contribution programme.
          </>,
        ],
      },
      {
        company: "External Activities",
        timeframe: "Mar 2023 — Oct 2024",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="YU" data-org-logo="yu">Career and AI Mentoring</strong><br/>
            Took part in career mentoring at Yeungnam University and AI lecture mentoring at Hanyang University.
          </>,
        ],
      },
      {
        company: "External Activities",
        timeframe: "Feb 2020 — Feb 2022",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="GS" data-org-logo="gyeongsan">Gyeongsan Youth Policy Participation Group</strong><br/>
            Joined youth-policy meetings and submitted suggestions.
          </>,
        ],
      },
      {
        company: "External Activities",
        timeframe: "Mar 2020 — Nov 2022",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="YU" data-org-logo="yu">Hana Technology — University IT Support Work</strong><br/>
            Worked at a university-affiliated IT support company.
          </>,
        ],
      },
      {
        company: "Military Service",
        timeframe: "Feb 2018 — Oct 2019",
        role: "",
        achievements: [
          <>
            <strong data-experience-title data-org-mark="ARMY">Republic of Korea Army — Sergeant</strong><br/>
            Completed mandatory service after early promotion by three months.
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
