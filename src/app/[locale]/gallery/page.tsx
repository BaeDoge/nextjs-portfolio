import { Flex, Meta, Schema } from "@once-ui-system/core";
import GalleryView from "@/components/gallery/GalleryView";
import { baseURL, gallery, person } from "@/resources";
import AwardStrip from "@/components/AwardStrip";
import { getLocale } from "next-intl/server";

import { PAGE_DESCRIPTIONS, withAlternates } from "@/utils/seo";

export async function generateMetadata() {
  const locale = await getLocale();
  return withAlternates(
    Meta.generate({
      title: gallery.title,
      description: PAGE_DESCRIPTIONS.gallery[locale === "en" ? "en" : "ko"],
      baseURL: baseURL,
      image: `/api/og/generate?title=${encodeURIComponent(gallery.title)}`,
      path: gallery.path,
    }),
    gallery.path,
    locale,
  );
}

export default async function Gallery() {
  const locale = await getLocale();
  const isEn = locale === "en";
  return (
    <Flex maxWidth="l" direction="column" gap="0">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={gallery.title}
        description={gallery.description}
        path={gallery.path}
        image={`/api/og/generate?title=${encodeURIComponent(gallery.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${gallery.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <GalleryView />

      {/* 수상 증서 스트립 */}
      <AwardStrip
        title={isEn ? "Awards" : "수상 내역"}
        items={isEn ? AWARD_ITEMS_EN : AWARD_ITEMS}
        speed={0.8}   // 약 60px/s로 빠르게 이동
      />

      {/* 자격증·수료증 스트립 */}
      <AwardStrip
        title={isEn ? "Certificates & Training" : "자격증 및 수료증"}
        items={isEn ? CERT_ITEMS_EN : CERT_ITEMS}
        speed={1.0}
      />

      {/* 경력·활동 증빙 스트립 */}
      <AwardStrip
        title={isEn ? "Experience Records" : "경력 증빙"}
        items={isEn ? EXPERIENCE_ITEMS_EN : EXPERIENCE_ITEMS}
        speed={0.9}
      />
    </Flex>
  );
}

const AWARD_ITEMS = [
  { src: "/awards/ai-idea.jpg",           label: "인공지능 학습용 데이터 공모전" },
  { src: "/awards/ai-speaker.jpg",        label: "AI Speaker 데이터분석 경진대회" },
  { src: "/awards/best-paper.jpg",        label: "대한임베디드공학회 우수논문발표상" },
  { src: "/awards/coast-guard.jpg",       label: "해양경찰청 데이터 활용 공모전" },
  { src: "/awards/embedded-sw.jpg",       label: "아크데이타 대표이사상" },
  { src: "/awards/iot-competition.jpg",   label: "영남대 IoT 경진대회 최우수상" },
  { src: "/awards/kb-ai-challenge.jpg",   label: "KB Future Finance AI Challenge" },
  { src: "/awards/pohang-technopark.jpg", label: "경북 공공데이터 AI 공모전" },
  { src: "/awards/police-film.jpg",       label: "경찰청 인권영화제 공모전" },
  { src: "/awards/slogan.jpg",            label: "청소년 안전문화 콘텐츠 공모전" },
];
const CERT_ITEMS = [
  { src: "/certificates/ai-application.jpg", label: "AI 온라인 실무 응용 교육과정" },
  { src: "/certificates/ai-basic.jpg", label: "AI 온라인 실무 기본 교육과정" },
  { src: "/certificates/ai-cert.jpg", label: "인공지능 자격(전문가)" },
  { src: "/certificates/dasp.jpg", label: "데이터아키텍처 준전문가(DAsP)" },
  { src: "/certificates/sqld.jpg", label: "SQL 개발자(SQLD)" },
  { src: "/certificates/adsp.jpg", label: "데이터분석 준전문가(ADsP)" },
  { src: "/certificates/aice.png", label: "AICE Associate" },
  { src: "/certificates/ai-employment.jpg", label: "AI 취업교육" },
  { src: "/certificates/qisens-intern.jpg", label: "Qisens AI 인턴 수행확인서" },
  { src: "/certificates/gyungsan01.jpg", label: "경산청년정책단 1기" },
  { src: "/certificates/gyungsan02.jpg", label: "경산청년정책단 2기" },
  { src: "/certificates/mentoring.jpg", label: "YU 학업멘토링 활동인증서" },
  { src: "/certificates/insure01.jpg", label: "제3보험 대리점시험 합격증" },
  { src: "/certificates/insure02.jpg", label: "손해보험 신규등록교육 수료 (40시간)" },
  { src: "/certificates/insure03.jpg", label: "손해보험 대리점시험 합격증" },
  { src: "/certificates/insure04.jpg", label: "생명보험 대리점시험 합격증" },
  { src: "/certificates/insure05.jpg", label: "생명보험·제3보험 신규등록교육 수료 (45시간)" },
  { src: "/certificates/pccp.jpg", label: "PCCP Lv.3 Python" },
  { src: "/certificates/pcce.jpg", label: "PCCE Master Python" },
];
// ── 영어 라벨 ──────────────────────────────────────────────
const AWARD_ITEMS_EN = [
  { src: "/awards/ai-idea.jpg",           label: "AI Training Data Utilisation Competition" },
  { src: "/awards/ai-speaker.jpg",        label: "AI Speaker Data Analysis Competition" },
  { src: "/awards/best-paper.jpg",        label: "IEIE Best Paper Presentation Award" },
  { src: "/awards/coast-guard.jpg",       label: "Korea Coast Guard Data Utilisation Competition" },
  { src: "/awards/embedded-sw.jpg",       label: "Arcdata CEO Award" },
  { src: "/awards/iot-competition.jpg",   label: "Yeungnam University IoT Competition — Grand Prize" },
  { src: "/awards/kb-ai-challenge.jpg",   label: "KB Future Finance AI Challenge" },
  { src: "/awards/pohang-technopark.jpg", label: "Gyeongbuk Public Data AI Competition" },
  { src: "/awards/police-film.jpg",       label: "National Police Agency Human Rights Film Competition" },
  { src: "/awards/slogan.jpg",            label: "Youth Safety Culture Content Competition" },
];

const CERT_ITEMS_EN = [
  { src: "/certificates/ai-application.jpg", label: "AI Online Practical Training — Applied Course" },
  { src: "/certificates/ai-basic.jpg", label: "AI Online Practical Training — Fundamentals" },
  { src: "/certificates/ai-cert.jpg", label: "Certified AI Expert" },
  { src: "/certificates/dasp.jpg", label: "DAsP — Data Architecture Semi-Professional" },
  { src: "/certificates/sqld.jpg", label: "SQLD — SQL Developer" },
  { src: "/certificates/adsp.jpg", label: "ADsP — Advanced Data Analytics Semi-Professional" },
  { src: "/certificates/aice.png", label: "AICE Associate" },
  { src: "/certificates/ai-employment.jpg", label: "AI Career Training" },
  { src: "/certificates/qisens-intern.jpg", label: "Qisens AI Internship Certificate" },
  { src: "/certificates/gyungsan01.jpg", label: "Gyeongsan Youth Policy Group, 1st Cohort" },
  { src: "/certificates/gyungsan02.jpg", label: "Gyeongsan Youth Policy Group, 2nd Cohort" },
  { src: "/certificates/mentoring.jpg", label: "YU Academic Mentoring Activity Certificate" },
  { src: "/certificates/insure01.jpg", label: "Third-Party Insurance Agency Exam Pass" },
  { src: "/certificates/insure02.jpg", label: "Non-Life Insurance Registration Training (40 Hours)" },
  { src: "/certificates/insure03.jpg", label: "Non-Life Insurance Agency Exam Pass" },
  { src: "/certificates/insure04.jpg", label: "Life Insurance Agency Exam Pass" },
  { src: "/certificates/insure05.jpg", label: "Life & Third-Party Insurance Registration Training (45 Hours)" },
  { src: "/certificates/pccp.jpg", label: "PCCP Level 3 — Python 3" },
  { src: "/certificates/pcce.jpg", label: "PCCE Master — Python 3" },
];


const EXPERIENCE_ITEMS = [
  { src: "/certificates/etri-career.png", label: "한국전자통신연구원(ETRI) 경력증명서" },
  { src: "/certificates/work-record.png", label: "국가근로장학금 근로내역증명서" },
];

const EXPERIENCE_ITEMS_EN = [
  { src: "/certificates/etri-career.png", label: "ETRI Career Certificate" },
  { src: "/certificates/work-record.png", label: "National Work-Study Scholarship Employment Record" },
];
