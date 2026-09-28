import { resolveVideoPlaybackUrl } from "@/lib/media/video-url";

export function LessonVideo({ videoUrl }: { videoUrl: string | null }) {
  const playbackUrl = resolveVideoPlaybackUrl(videoUrl);

  return (
    <div className="lms-video-frame">
      {playbackUrl ? (
        <video
          controls
          playsInline
          preload="metadata"
          src={playbackUrl}
        >
          Your browser does not support video playback.
        </video>
      ) : (
        <p className="lms-video-placeholder">Video coming soon.</p>
      )}
    </div>
  );
}
