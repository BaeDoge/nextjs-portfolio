// src/components/AwardStrip.tsx
"use client";

import { useEffect, useRef } from "react";

interface StripItem {
  src: string;
  label: string;
}

interface AwardStripProps {
  title: string;
  items: StripItem[];
  speed?: number;      // px/frame, 기본 0.5
  imageRatio?: string; // CSS aspect-ratio, 기본 "3/4"
}

export default function AwardStrip({
  title,
  items,
  speed = 0.5,
  imageRatio = "3/4",
}: AwardStripProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  // 무한 루프용 두 배 복사. 두 번째 묶음은 화면 읽기/키보드 탐색에서 제외합니다.
  const doubled = [...items, ...items];
  const openImageLabel = /[가-힣]/.test(title)
    ? "새 탭에서 이미지 열기"
    : "Open image in a new tab";

  useEffect(() => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pauseReasons = new Set<string>();
    let x = 0;
    let raf: number | null = null;

    const stop = () => {
      if (raf !== null) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    };

    const tick = () => {
      raf = null;

      if (pauseReasons.size === 0 && !document.hidden && !motionPreference.matches) {
        x -= speed;
        const half = track.scrollWidth / 2;
        if (Math.abs(x) >= half) x = 0;
        track.style.transform = `translateX(${x}px)`;
      }

      start();
    };

    const start = () => {
      if (
        raf === null &&
        pauseReasons.size === 0 &&
        !document.hidden &&
        !motionPreference.matches
      ) {
        raf = requestAnimationFrame(tick);
      }
    };

    const pause = (reason: string) => {
      pauseReasons.add(reason);
      stop();
    };

    const resume = (reason: string) => {
      pauseReasons.delete(reason);
      start();
    };

    const onFocusOut = (event: FocusEvent) => {
      const nextTarget = event.relatedTarget;
      if (!(nextTarget instanceof Node) || !track.contains(nextTarget)) {
        resume("focus");
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionPreferenceChange = () => {
      if (motionPreference.matches) {
        stop();
        x = 0;
        track.style.transform = "translateX(0)";
      } else {
        start();
      }
    };

    const onMouseEnter = () => pause("hover");
    const onMouseLeave = () => resume("hover");
    const onFocusIn = () => pause("focus");
    const onTouchStart = () => pause("touch");
    const onTouchEnd = () => resume("touch");

    track.addEventListener("mouseenter", onMouseEnter);
    track.addEventListener("mouseleave", onMouseLeave);
    track.addEventListener("focusin", onFocusIn);
    track.addEventListener("focusout", onFocusOut);
    track.addEventListener("touchstart", onTouchStart, { passive: true });
    track.addEventListener("touchend", onTouchEnd, { passive: true });
    track.addEventListener("touchcancel", onTouchEnd, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionPreference.addEventListener("change", onMotionPreferenceChange);

    onMotionPreferenceChange();

    return () => {
      stop();
      track.removeEventListener("mouseenter", onMouseEnter);
      track.removeEventListener("mouseleave", onMouseLeave);
      track.removeEventListener("focusin", onFocusIn);
      track.removeEventListener("focusout", onFocusOut);
      track.removeEventListener("touchstart", onTouchStart);
      track.removeEventListener("touchend", onTouchEnd);
      track.removeEventListener("touchcancel", onTouchEnd);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
    };
  }, [items.length, speed]);

  return (
    <div style={{ width: "100%", marginTop: "3rem", paddingBottom: "2rem" }}>
      {/* 구분선 + 타이틀 */}
      <div style={{
        display: "flex", alignItems: "center",
        gap: 14, marginBottom: 16,
      }}>
        <div style={{
          flex: 1, height: "0.5px",
          background: "var(--neutral-alpha-weak)",
        }} />
        <span style={{
          fontSize: 11,
          color: "var(--neutral-on-background-weak)",
          letterSpacing: "0.5px",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}>
          {title}
        </span>
        <div style={{
          flex: 1, height: "0.5px",
          background: "var(--neutral-alpha-weak)",
        }} />
      </div>

      {/* 스크롤 트랙 */}
      <div style={{ overflow: "hidden", width: "100%" }}>
        <div
          ref={trackRef}
          role="group"
          aria-label={title}
          style={{
            display: "flex",
            gap: 10,
            width: "max-content",
            willChange: "transform",
          }}
        >
          {doubled.map((item, i) => {
            const isDuplicate = i >= items.length;

            return (
              <a
                key={`${item.src}-${i}`}
                href={item.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} - ${openImageLabel}`}
                aria-hidden={isDuplicate}
                tabIndex={isDuplicate ? -1 : 0}
                style={{
                  display: "block",
                  flexShrink: 0,
                  width: 120,
                  borderRadius: 8,
                  overflow: "hidden",
                  border: "0.5px solid var(--neutral-alpha-medium)",
                  background: "var(--background-overlay)",
                  color: "inherit",
                  textDecoration: "none",
                  cursor: "pointer",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.transform = "scale(1.04)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 4px 16px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  loading="lazy"
                  style={{
                    width: "100%",
                    aspectRatio: imageRatio,
                    objectFit: "cover",
                    display: "block",
                  }}
                  onError={e => {
                    const el = e.target as HTMLImageElement;
                    el.style.display = "none";
                    const placeholder = el.nextSibling as HTMLElement;
                    if (placeholder) placeholder.style.display = "flex";
                  }}
                />
                {/* 이미지 없을 때 플레이스홀더 */}
                <div style={{
                  display: "none",
                  width: "100%",
                  aspectRatio: imageRatio,
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--neutral-alpha-weak)",
                  fontSize: 20,
                }}>
                  📄
                </div>
                <div style={{
                  padding: "6px 8px",
                  fontSize: 10,
                  color: "var(--neutral-on-background-weak)",
                  lineHeight: 1.4,
                  textAlign: "center",
                }}>
                  {item.label}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
