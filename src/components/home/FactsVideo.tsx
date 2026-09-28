"use client";

import { useRef } from "react";

type VideoEl = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitRequestFullscreen?: () => Promise<void>;
};

export function FactsVideo({ src }: { src: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  async function enterFullscreen() {
    const wrap = wrapRef.current;
    const video = videoRef.current as VideoEl | null;
    if (!video) {
      return;
    }

    const target = (wrap ?? video) as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    };

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }
      if (target.requestFullscreen) {
        await target.requestFullscreen();
        return;
      }
      if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
        return;
      }
      if (target.webkitRequestFullscreen) {
        await target.webkitRequestFullscreen();
      }
    } catch {
      video.controls = true;
    }
  }

  return (
    <div ref={wrapRef} className="video facts-local-video">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        src={src}
      />
      <button
        type="button"
        className="facts-video-fs"
        onClick={enterFullscreen}
        aria-label="Enter fullscreen"
        title="Fullscreen"
      >
        <i className="fa fa-expand" aria-hidden="true" />
      </button>
    </div>
  );
}
