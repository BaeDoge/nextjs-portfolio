// src/components/AwardStrip.tsx
"use client";

import { useEffect, useRef, useState } from "react";

interface StripItem {
  src: string;
  label: string;
}

interface AwardStripProps {
  title: string;
  items: StripItem[];
  speed?: number;
  imageRatio?: string;
}

export default function AwardStrip({
  title,
  items,
  speed = 1.0,
  imageRatio = "3/4",
}: AwardStripProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [copyCount, setCopyCount] = useState(2);

  const openImageLabel = /[가-힣]/.test(title)
    ? "새 탭에서 이미지 열기"
    : "Open image in a new tab";

  // The certificate collection can be shorter than the viewport.
  // Add enough repeated sets to keep the track filled at every viewport width.
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || items.length === 0) return;

    const updateCopies = () => {
      const firstItem = track.children[0] as HTMLElement | undefined;
      const firstRepeatedItem = track.children[items.length] as HTMLElement | undefined;
      const oneSetWidth = firstItem && firstRepeatedItem
        ? firstRepeatedItem.getBoundingClientRect().left - firstItem.getBoundingClientRect().left
        : 0;
      if (oneSetWidth <= 0) return;

      const requiredCopies = Math.max(2, Math.ceil(viewport.clientWidth / oneSetWidth) + 2);
      setCopyCount((current) => current === requiredCopies ? current : requiredCopies);
    };

    const observer = new ResizeObserver(updateCopies);
    observer.observe(viewport);
    updateCopies();

    return () => observer.disconnect();
  }, [items.length]);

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

    const getLoopWidth = () => {
      const firstItem = track.children[0] as HTMLElement | undefined;
      const firstRepeatedItem = track.children[items.length] as HTMLElement | undefined;
      return firstItem && firstRepeatedItem
        ? firstRepeatedItem.getBoundingClientRect().left - firstItem.getBoundingClientRect().left
        : 0;
    };

    const tick = () => {
      raf = null;

      if (pauseReasons.size === 0 && !document.hidden && !motionPreference.matches) {
        x -= speed;
        const loopWidth = getLoopWidth();
        if (loopWidth > 0 && x <= -loopWidth) x += loopWidth;
        track.style.transform = `translate3d(${x}px, 0, 0)`;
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
        track.style.transform = "translate3d(0, 0, 0)";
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
  }, [items.length, speed, copyCount]);

  const repeatedItems = Array.from({ length: copyCount }, (_, copyIndex) =>
    items.map((item, itemIndex) => ({ ...item, copyIndex, itemIndex })),
  ).flat();

  return (
    <div style={{ width: "100%", marginTop: "3rem", paddingBottom: "2rem" }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        marginBottom: 18,
      }}>
        <div style={{
          flex: 1,
          height: "0.5px",
          background: "var(--neutral-alpha-weak)",
        }} />
        <span style={{
          fontSize: 12,
          fontWeight: 600,
          color: "var(--neutral-on-background-medium)",
          letterSpacing: "0.5px",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}>
          {title}
        </span>
        <div style={{
          flex: 1,
          height: "0.5px",
          background: "var(--neutral-alpha-weak)",
        }} />
      </div>

      <div ref={viewportRef} style={{ overflow: "hidden", width: "100%" }}>
        <div
          ref={trackRef}
          role="group"
          aria-label={title}
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 12,
            width: "max-content",
            willChange: "transform",
          }}
        >
          {repeatedItems.map((item) => {
            const isDuplicate = item.copyIndex > 0;
            return (
              <a
                key={`${item.src}-${item.copyIndex}-${item.itemIndex}`}
                href={item.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} - ${openImageLabel}`}
                aria-hidden={isDuplicate}
                tabIndex={isDuplicate ? -1 : 0}
                style={{
                  display: "block",
                  flexShrink: 0,
                  width: 156,
                  borderRadius: 10,
                  overflow: "hidden",
                  border: "1px solid var(--neutral-alpha-medium)",
                  background: "var(--background-overlay)",
                  color: "inherit",
                  textDecoration: "none",
                  cursor: "pointer",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.transform = "translateY(-3px)";
                  event.currentTarget.style.boxShadow = "0 8px 22px rgba(0,0,0,0.14)";
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.transform = "translateY(0)";
                  event.currentTarget.style.boxShadow = "none";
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
                  onError={(event) => {
                    const image = event.currentTarget;
                    image.style.display = "none";
                    const placeholder = image.nextElementSibling as HTMLElement | null;
                    if (placeholder) placeholder.style.display = "flex";
                  }}
                />
                <div style={{
                  display: "none",
                  width: "100%",
                  aspectRatio: imageRatio,
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--neutral-alpha-weak)",
                  color: "var(--neutral-on-background-weak)",
                  fontSize: 24,
                }}>
                  <span aria-hidden="true">▤</span>
                </div>
                <div style={{
                  minHeight: 48,
                  padding: "9px 10px",
                  fontSize: 12,
                  fontWeight: 550,
                  color: "var(--neutral-on-background-medium)",
                  lineHeight: 1.5,
                  textAlign: "center",
                  overflowWrap: "break-word",
                  wordBreak: "keep-all",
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
