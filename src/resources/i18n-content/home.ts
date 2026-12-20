// 홈 화면 텍스트(ko/en). src/app/[locale]/page.tsx 에서 사용합니다.
// 줄바꿈이 필요한 필드는 string[] 로 두고, 렌더링할 때 <br/> 로 이어 붙입니다.

import { Dictionary } from "./types";

export interface HomeText {
  title: string;
  description: string;
  /** 여러 줄이면 배열 원소 하나가 한 줄 */
  headline: string[];
  featured: {
    role: string;
    company: string;
  };
  subline: string;
}

export const homeText: Dictionary<HomeText> = {
  ko: {
    title: "배승호's Portfolio",
    description: "금융 AI 서비스와 운영 플랫폼을 개발하는 Financial AI Platform Engineer의 포트폴리오",
    headline: ["Financial AI Platform Engineer,", "배승호입니다."],
    featured: {
      role: "Financial AI Platform Engineer",
      company: "KB Kookmin Bank",
    },
    subline: "“컴퓨터가 이해할 수 있는 코드는 누구나 짤 수 있다. 좋은 프로그래머는 사람이 이해할 수 있는 코드를 짠다.”",
  },
  en: {
    title: "Seung Ho Bae's Portfolio",
    description: "Portfolio of a Financial AI Platform Engineer building AI services and operational platforms.",
    headline: ["Financial AI Platform Engineer,", "Seung Ho Bae."],
    featured: {
      role: "AI Platform Engineer",
      company: "KB Kookmin Bank",
    },
    subline: "“Any fool can write code that a computer can understand. Good programmers write code that humans can understand.”",
  },
};
