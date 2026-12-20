import { getPostsByLocale } from "@/utils/utils";
import { Column, Text } from "@once-ui-system/core";
import { ProjectCard } from "@/components";
import { getLocale } from "next-intl/server";
import {
  isFeaturedProject,
  isIndividualCompetitionProject,
  isPersonalProject,
  isProfessionalProject,
  isTeamCompetitionProject,
  sortProjectsByPriority,
} from "@/resources/project-categories";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
  include?: string[];
  compact?: boolean;
  category?: "professional" | "personal" | "team-competition" | "individual-competition";
}

export async function Projects({ range, exclude, include, compact = false, category }: ProjectsProps) {
  const locale = await getLocale();
  const isEn = locale === "en";
  let allProjects = getPostsByLocale("work", locale);

  if (category === "professional") {
    allProjects = allProjects.filter((post) => isProfessionalProject(post.slug));
  } else if (category === "team-competition") {
    allProjects = allProjects.filter((post) => isTeamCompetitionProject(post.slug));
  } else if (category === "individual-competition") {
    allProjects = allProjects.filter((post) => isIndividualCompetitionProject(post.slug));
  } else if (category === "personal") {
    allProjects = allProjects.filter((post) => isPersonalProject(post.slug));
  }

  if (include?.length) {
    const included = new Set(include);
    allProjects = allProjects.filter((post) => included.has(post.slug));
  }
  if (exclude?.length) {
    const excluded = new Set(exclude);
    allProjects = allProjects.filter((post) => !excluded.has(post.slug));
  }

  const sortedProjects = include?.length
    ? [...allProjects].sort((a, b) => include.indexOf(a.slug) - include.indexOf(b.slug))
    : sortProjectsByPriority(allProjects);
  const rangedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;
  const isCompetitionCategory = category === "team-competition" || category === "individual-competition";
  const featuredProjects = compact
    ? []
    : rangedProjects.filter((post) => isFeaturedProject(post.slug) || isCompetitionCategory);
  const otherProjects = compact
    ? rangedProjects
    : isCompetitionCategory
      ? []
      : rangedProjects.filter((post) => !isFeaturedProject(post.slug));

  const renderCompact = (post: (typeof rangedProjects)[number]) => {
    const prefix = locale === "ko" ? "" : `/${locale}`;
    const image = post.metadata.images?.find((src) => /\.(jpe?g|png|webp|avif|svg)$/i.test(src));
    return (
      <a
        key={post.slug}
        href={`${prefix}/work/${post.slug}`}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          minWidth: 0,
          padding: 12,
          borderRadius: 12,
          border: "0.5px solid var(--neutral-alpha-medium)",
          background: "var(--background-overlay)",
          color: "inherit",
          textDecoration: "none",
        }}
      >
        {image ? (
          <img
            src={image}
            alt=""
            width={128}
            height={72}
            loading="lazy"
            style={{ width: 128, height: 72, flexShrink: 0, objectFit: "cover", borderRadius: 8 }}
          />
        ) : (
          <div style={{ width: 128, height: 72, flexShrink: 0, borderRadius: 8, background: "var(--neutral-alpha-weak)" }} />
        )}
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.45, color: "var(--neutral-on-background-strong)" }}>
            {post.metadata.title}
          </div>
          <div style={{
            marginTop: 4,
            fontSize: 11,
            lineHeight: 1.5,
            color: "var(--neutral-on-background-weak)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}>
            {post.metadata.summary}
          </div>
          <div style={{ marginTop: 5, fontSize: 10, color: "var(--neutral-on-background-weak)" }}>
            {post.metadata.tag ?? (isEn ? "Project" : "프로젝트")}
          </div>
        </div>
      </a>
    );
  };

  return (
    <Column fillWidth gap="l" marginBottom="40" paddingX="l">
      {featuredProjects.map((post) => (
        <Column key={post.slug} fillWidth gap="xs">
          {!isCompetitionCategory && (
            <Text variant="label-strong-s" onBackground="brand-weak">
              {isEn ? "Featured project" : "대표 프로젝트"}
            </Text>
          )}
          <ProjectCard
            priority
            href={locale === "ko" ? `/work/${post.slug}` : `/${locale}/work/${post.slug}`}
            images={post.metadata.images}
            title={post.metadata.title}
            description={post.metadata.summary}
            content={post.content}
            avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}
            link={post.metadata.link || ""}
            linkLabel={post.metadata.linkLabel || (isEn ? "External link" : "프로젝트 링크")}
          />
        </Column>
      ))}
      {otherProjects.length > 0 && (
        <Column fillWidth gap="s">
          {!compact && (
            <Text variant="label-strong-s" onBackground="neutral-weak">
              {isEn ? "Other projects" : "그 외 프로젝트"}
            </Text>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", gap: 10 }}>
            {otherProjects.map(renderCompact)}
          </div>
        </Column>
      )}
    </Column>
  );
}
