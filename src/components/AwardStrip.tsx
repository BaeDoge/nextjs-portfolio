"use client";

interface StripItem {
  src: string;
  label: string;
}

interface AwardStripProps {
  title: string;
  items: StripItem[];
  /** Kept for compatibility with existing page props; this component is intentionally static. */
  speed?: number;
  imageRatio?: string;
}

/**
 * Static, one-item-per-record gallery for awards and certificates.
 * The previous marquee cloned every record several times, which made
 * the same award appear repeatedly to users and assistive technology.
 */
export default function AwardStrip({
  title,
  items,
  imageRatio = "3 / 4",
}: AwardStripProps) {
  return (
    <section aria-label={title} style={{ width: "100%", marginTop: "2.5rem", paddingBottom: "1.5rem" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          marginBottom: 18,
        }}
      >
        <div style={{ flex: 1, height: "1px", background: "var(--neutral-alpha-weak)" }} />
        <h2
          style={{
            margin: 0,
            fontSize: 12,
            fontWeight: 650,
            color: "var(--neutral-on-background-medium)",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
          }}
        >
          {title}
        </h2>
        <div style={{ flex: 1, height: "1px", background: "var(--neutral-alpha-weak)" }} />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(132px, 1fr))",
          gap: 12,
          width: "100%",
        }}
      >
        {items.map((item) => (
          <a
            key={item.src}
            href={item.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.label} — ${/[가-힣]/.test(title) ? "새 탭에서 이미지 열기" : "Open image in a new tab"}`}
            style={{
              display: "block",
              minWidth: 0,
              overflow: "hidden",
              borderRadius: 10,
              border: "1px solid var(--neutral-alpha-medium)",
              background: "var(--background-overlay)",
              color: "inherit",
              textDecoration: "none",
              transition: "transform 160ms ease, border-color 160ms ease",
            }}
          >
            <img
              src={item.src}
              alt={item.label}
              loading="lazy"
              decoding="async"
              style={{
                display: "block",
                width: "100%",
                aspectRatio: imageRatio,
                objectFit: "cover",
                background: "var(--neutral-alpha-weak)",
              }}
            />
            <span
              style={{
                display: "block",
                minHeight: 48,
                padding: "9px 10px",
                fontSize: 12,
                fontWeight: 550,
                lineHeight: 1.5,
                textAlign: "center",
                color: "var(--neutral-on-background-medium)",
                overflowWrap: "break-word",
                wordBreak: "keep-all",
              }}
            >
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
