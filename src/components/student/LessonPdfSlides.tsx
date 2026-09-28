"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import {
  buildCloudinaryPdfPageUrl,
  isCloudinaryUrl,
  resolveMediaUrl,
} from "@/lib/media/video-url";

type FullscreenEl = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void>;
};

type LessonPdfSlidesProps = {
  pdfUrl: string | null;
  pageCount: number | null;
};

export function LessonPdfSlides({ pdfUrl, pageCount }: LessonPdfSlidesProps) {
  const resolved = resolveMediaUrl(pdfUrl);
  const totalPages = Math.max(1, pageCount ?? 1);
  const [page, setPage] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const pageImageUrl =
    isCloudinaryUrl(resolved) && resolved
      ? buildCloudinaryPdfPageUrl(resolved, page)
      : null;

  function goTo(next: number) {
    setPage(Math.min(totalPages, Math.max(1, next)));
  }

  function beginSwipe(clientX: number) {
    swipeStartX.current = clientX;
  }

  function endSwipe(clientX: number) {
    if (swipeStartX.current == null) {
      return;
    }
    const delta = clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(delta) < 48) {
      return;
    }
    goTo(delta < 0 ? page + 1 : page - 1);
  }

  useEffect(() => {
    setPage(1);
  }, [resolved]);

  useEffect(() => {
    function onFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        setPage((current) => Math.max(1, current - 1));
      } else if (event.key === "ArrowRight") {
        setPage((current) => Math.min(totalPages, current + 1));
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [totalPages]);

  async function toggleFullscreen() {
    const target = wrapRef.current as FullscreenEl | null;
    if (!target) {
      return;
    }

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }
      if (target.requestFullscreen) {
        await target.requestFullscreen();
        return;
      }
      if (target.webkitRequestFullscreen) {
        await target.webkitRequestFullscreen();
      }
    } catch {
      // Browser blocked fullscreen; keep in-page viewer.
    }
  }

  function onTouchStart(event: TouchEvent) {
    beginSwipe(event.changedTouches[0]?.clientX ?? 0);
  }

  function onTouchEnd(event: TouchEvent) {
    endSwipe(event.changedTouches[0]?.clientX ?? 0);
  }

  if (!resolved) {
    return (
      <div className="lms-video-frame">
        <p className="lms-video-placeholder">Slides coming soon.</p>
      </div>
    );
  }

  return (
    <div ref={wrapRef} className="lms-slides">
      <div
        className="lms-slides-stage"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onPointerDown={(event) => {
          if (event.pointerType === "mouse") {
            beginSwipe(event.clientX);
          }
        }}
        onPointerUp={(event) => {
          if (event.pointerType === "mouse") {
            endSwipe(event.clientX);
          }
        }}
        role="img"
        aria-label={`Slide ${page} of ${totalPages}`}
      >
        {pageImageUrl ? (
          // Cloudinary renders each PDF page as an image for swipe navigation.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={pageImageUrl}
            src={pageImageUrl}
            alt={`Slide ${page} of ${totalPages}`}
            className="lms-slides-image"
            draggable={false}
          />
        ) : (
          <iframe
            title={`PDF slide ${page}`}
            className="lms-slides-iframe"
            src={`${resolved}#page=${page}&view=FitH`}
          />
        )}
        <button
          type="button"
          className="lms-slides-fs"
          onClick={(event) => {
            event.stopPropagation();
            void toggleFullscreen();
          }}
          onPointerDown={(event) => event.stopPropagation()}
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        >
          <i
            className={`fa ${isFullscreen ? "fa-compress" : "fa-expand"}`}
            aria-hidden="true"
          />
        </button>
      </div>
      <div className="lms-slides-controls">
        <button
          type="button"
          className="lms-slides-nav"
          onClick={() => goTo(page - 1)}
          disabled={page <= 1}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <p className="lms-slides-status">
          Page {page} of {totalPages}
        </p>
        <button
          type="button"
          className="lms-slides-nav"
          onClick={() => goTo(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next slide"
        >
          ›
        </button>
      </div>
      <p className="lms-slides-hint">Swipe left or right to change pages</p>
    </div>
  );
}
