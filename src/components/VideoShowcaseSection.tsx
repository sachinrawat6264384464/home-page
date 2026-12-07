"use client";

import { ScrollReveal } from "./ScrollReveal";

/**
 * Paste any YouTube link (watch, share, shorts, or embed) here or set
 * NEXT_PUBLIC_YOUTUBE_VIDEO_URL in .env.local to play directly on the page in HD.
 */
const YOUTUBE_VIDEO_URL =
  process.env.NEXT_PUBLIC_YOUTUBE_VIDEO_URL ??
  "https://www.youtube.com/watch?v=dFVOZKi9EhA";

function extractYouTubeId(input: string): string | null {
  const value = input.trim();
  if (!value) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(value)) {
    return value;
  }

  try {
    const url = new URL(value);
    if (url.hostname === "youtu.be") {
      const id = url.pathname.replace("/", "").split("/")[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    const vParam = url.searchParams.get("v");
    if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) {
      return vParam;
    }

    const parts = url.pathname.split("/").filter(Boolean);
    for (const marker of ["embed", "shorts", "live"]) {
      const idx = parts.indexOf(marker);
      if (idx !== -1 && parts[idx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[idx + 1])) {
        return parts[idx + 1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function VideoShowcaseSection({
  videoUrl = YOUTUBE_VIDEO_URL,
}: {
  videoUrl?: string;
}) {
  const videoId = extractYouTubeId(videoUrl);
  const embedSrc = videoId
    ? `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&vq=hd1080`
    : null;

  return (
    <section
      aria-label="Featured Brand Video"
      className="cv-auto w-full bg-[#FFF2E2] py-10 sm:py-14 md:py-18 px-3 sm:px-[4%] overflow-x-clip"
    >
      <ScrollReveal direction="center" className="mx-auto w-full max-w-[1380px]">
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-[0_24px_65px_rgba(13,62,98,0.16)] border border-[#E2762B]/20">
          {embedSrc ? (
            <iframe
              src={embedSrc}
              title="Harish Sanitation Group Video Showcase"
              className="absolute inset-0 w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#161616] via-[#0B0B0B] to-[#1A120B] text-white p-6 text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#E2762B] flex items-center justify-center shadow-[0_12px_34px_rgba(226,118,43,0.45)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-8 h-8 sm:w-9 sm:h-9 translate-x-0.5 text-white"
                  aria-hidden="true"
                >
                  <path d="M8 5.14v14l11-7-11-7z" />
                </svg>
              </div>
              <p className="mt-5 text-sm sm:text-base font-medium text-white/80 max-w-md">
                Big-screen HD YouTube showcase ready — share your YouTube link or
                set <code className="text-[#FFE2CA]">NEXT_PUBLIC_YOUTUBE_VIDEO_URL</code> to play here.
              </p>
            </div>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
