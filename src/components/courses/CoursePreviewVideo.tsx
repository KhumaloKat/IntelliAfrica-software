import { resolveVideoPlaybackUrl } from "@/lib/media/video-url";

export function CoursePreviewVideo({ videoUrl }: { videoUrl: string | null | undefined }) {
  const playbackUrl = resolveVideoPlaybackUrl(videoUrl);
  if (!playbackUrl) {
    return null;
  }

  return (
    <div className="course-preview-video">
      <video controls playsInline preload="metadata" src={playbackUrl}>
        Your browser does not support video playback.
      </video>
    </div>
  );
}
