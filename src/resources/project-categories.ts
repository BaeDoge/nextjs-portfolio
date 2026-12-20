/**
 * Work-page classification, representative projects, and related-project links.
 * Projects not listed in a specific group are treated as personal projects.
 */
export const PROFESSIONAL_PROJECT_ORDER = [
  "kb-video-consulting",
  "ai-lms-platform",
  "kb-ai-financial-assistant",
  "kb-chatbot-agent",
  "ai-avatar-poc",
  "etri_blood_pressure",
  "aerial_segmentation",
  "adhd-prediction",
] as const;

export const TEAM_COMPETITION_PROJECTS = [
  "kb_ai_financial_competion",
  "embedded_software",
] as const;

export const INDIVIDUAL_COMPETITION_PROJECTS = [
  "sk-ai-challenge",
] as const;

// Representative professional and side projects use the larger case-study layout.
export const FEATURED_PERSONAL_PROJECT_ORDER = [
  "baejoon-tech-blog",
  "knowledge-vault",
] as const;

export const FEATURED_PROJECTS = [
  "ai-lms-platform",
  "kb-chatbot-agent",
  "kb-video-consulting",
  "kb-ai-financial-assistant",
  ...FEATURED_PERSONAL_PROJECT_ORDER,
] as const;

const RELATED_PROJECTS: Record<string, string[]> = {
  "ai-lms-platform": ["kb-chatbot-agent", "ai-avatar-poc", "kb-video-consulting"],
  "kb-chatbot-agent": ["ai-lms-platform", "ai-avatar-poc", "knowledge-vault"],
  "kb-video-consulting": ["ai-lms-platform", "kb-chatbot-agent", "kb-ai-financial-assistant"],
  "ai-avatar-poc": ["kb-ai-financial-assistant", "kb-chatbot-agent", "ai-lms-platform"],
  "kb-ai-financial-assistant": ["ai-avatar-poc", "kb-chatbot-agent", "ai-lms-platform"],
  "etri_blood_pressure": ["aerial_segmentation", "adhd-prediction", "embedded_software"],
  "aerial_segmentation": ["etri_blood_pressure", "adhd-prediction", "embedded_software"],
  "adhd-prediction": ["aerial_segmentation", "etri_blood_pressure", "embedded_software"],
  "python-issue-crawler": ["ai-news-crawler", "baejoon-tech-blog", "knowledge-vault"],
  "ai-news-crawler": ["python-issue-crawler", "twenty-years-ago", "baejoon-tech-blog"],
  "baejoon-tech-blog": ["python-issue-crawler", "ai-news-crawler", "twenty-years-ago"],
  "twenty-years-ago": ["ai-news-crawler", "baejoon-tech-blog", "python-issue-crawler"],
  "knowledge-vault": ["ai-lms-platform", "python-issue-crawler"],
  "sk-ai-challenge": ["kb_ai_financial_competion", "embedded_software", "aerial_segmentation"],
  "kb_ai_financial_competion": ["sk-ai-challenge", "embedded_software", "kb-chatbot-agent"],
  "embedded_software": ["aerial_segmentation", "adhd-prediction", "etri_blood_pressure"],
  "ai-illustration-generator": ["ai-news-crawler", "twenty-years-ago", "python-issue-crawler"],
  "music-library-mixer": ["band-night-platform", "twenty-years-ago", "baejoon-tech-blog"],
  "band-night-platform": ["music-library-mixer", "baejoon-tech-blog", "ai-illustration-generator"],
  "team-calendar-platform": ["ai-lms-platform", "kb-video-consulting", "knowledge-vault"],
};

const professionalOrder = new Map<string, number>(
  PROFESSIONAL_PROJECT_ORDER.map((slug, index) => [slug, index]),
);
const featuredPersonalOrder = new Map<string, number>(
  FEATURED_PERSONAL_PROJECT_ORDER.map((slug, index) => [slug, index]),
);
const teamCompetitionSet = new Set<string>(TEAM_COMPETITION_PROJECTS);
const individualCompetitionSet = new Set<string>(INDIVIDUAL_COMPETITION_PROJECTS);
const featuredSet = new Set<string>(FEATURED_PROJECTS);

export function isProfessionalProject(slug: string): boolean {
  return professionalOrder.has(slug);
}
export function isTeamCompetitionProject(slug: string): boolean {
  return teamCompetitionSet.has(slug);
}
export function isIndividualCompetitionProject(slug: string): boolean {
  return individualCompetitionSet.has(slug);
}
export function isPersonalProject(slug: string): boolean {
  return !isProfessionalProject(slug)
    && !isTeamCompetitionProject(slug)
    && !isIndividualCompetitionProject(slug);
}
export function isFeaturedProject(slug: string): boolean {
  return featuredSet.has(slug);
}
export function getRelatedProjectSlugs(slug: string): string[] {
  return (RELATED_PROJECTS[slug] ?? []).slice(0, 3);
}

type ProjectLike = {
  slug: string;
  metadata: { publishedAt: string };
};

/** Professional projects follow the agreed order; other items are ordered by date. */
export function sortProjectsByPriority<T extends ProjectLike>(projects: T[]): T[] {
  return [...projects].sort((a, b) => {
    const aProfessional = professionalOrder.get(a.slug);
    const bProfessional = professionalOrder.get(b.slug);

    if (aProfessional !== undefined && bProfessional !== undefined) return aProfessional - bProfessional;
    if (aProfessional !== undefined) return -1;
    if (bProfessional !== undefined) return 1;

    const aPersonal = featuredPersonalOrder.get(a.slug);
    const bPersonal = featuredPersonalOrder.get(b.slug);

    if (aPersonal !== undefined && bPersonal !== undefined) return aPersonal - bPersonal;
    if (aPersonal !== undefined) return -1;
    if (bPersonal !== undefined) return 1;

    return (
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime()
    );
  });
}
