"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useCallback, useRef } from "react";

// Dynamically import ReactPlayer to avoid SSR issues
const ReactPlayer = dynamic(() => import("react-player"), { ssr: false }) as any;

interface VideoPlayerProps {
  url: string;
  className?: string;
  isBackground?: boolean;
  controls?: boolean;
}

/**
 * Normalizes various YouTube URL formats to the standard embed format
 * that ReactPlayer can reliably play.
 *
 * Supported inputs:
 *  - https://youtube.com/shorts/VIDEO_ID
 *  - https://www.youtube.com/shorts/VIDEO_ID?feature=share
 *  - https://youtu.be/VIDEO_ID
 *  - https://www.youtube.com/watch?v=VIDEO_ID  (already supported natively)
 *  - https://www.youtube.com/embed/VIDEO_ID    (already supported natively)
 */
function normalizeYouTubeUrl(url: string): string {
  // YouTube Shorts → watch?v=
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch) {
    return `https://www.youtube.com/watch?v=${shortsMatch[1]}`;
  }

  // youtu.be short links → watch?v=
  const shortLinkMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (shortLinkMatch) {
    return `https://www.youtube.com/watch?v=${shortLinkMatch[1]}`;
  }

  return url;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

let apiLoaded = false;
function loadYoutubeApi() {
  if (apiLoaded || typeof window === "undefined") return;
  apiLoaded = true;
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  const firstScriptTag = document.getElementsByTagName("script")[0];
  firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
}

export function VideoPlayer({
  url,
  className = "",
  isBackground = false,
  controls = false,
}: VideoPlayerProps) {
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerUrl = normalizeYouTubeUrl(url);

  useEffect(() => {
    setMounted(true);
    if (isBackground) {
      loadYoutubeApi();
    }
  }, [isBackground]);

  // Extract video ID for the iframe
  let videoId = "";
  const vMatch = playerUrl.match(/[?&]v=([^&]+)/);
  if (vMatch) {
    videoId = vMatch[1];
  }

  useEffect(() => {
    if (!mounted || !isBackground || !videoId || !iframeRef.current) return;

    let player: any = null;
    const initPlayer = () => {
      player = new window.YT.Player(iframeRef.current, {
        events: {
          onStateChange: (event: any) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED ||
              event.data === window.YT.PlayerState.UNSTARTED
            ) {
              setIsPlaying(false);
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const checkInterval = setInterval(() => {
        if (window.YT && window.YT.Player) {
          clearInterval(checkInterval);
          initPlayer();
        }
      }, 200);
      return () => clearInterval(checkInterval);
    }

    return () => {
      if (player && player.destroy) {
        player.destroy();
      }
    };
  }, [mounted, isBackground, videoId]);

  if (!mounted || !videoId) return null;

  if (isBackground) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${className}`}>
        {/* The YouTube iframe */}
        <div
          className="absolute inset-0 w-full h-full scale-[1.15] transition-opacity duration-700 ease-in-out"
          style={{ opacity: isPlaying ? 1 : 0 }}
        >
          <iframe
            ref={iframeRef}
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&disablekb=1&modestbranding=1&playsinline=1&loop=1&playlist=${videoId}&enablejsapi=1`}
            className="w-full h-full pointer-events-none"
            allow="autoplay; encrypted-media"
            frameBorder="0"
          />
        </div>

        {/* The Thumbnail Overlay (hides the YouTube native play button) */}
        {!isPlaying && (
          <div className="absolute inset-0 w-full h-full bg-black/10 z-10">
            <img
              src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
              alt="Video Thumbnail"
              className="w-full h-full object-cover opacity-90"
              onError={(e) => {
                // Fallback to hqdefault if maxresdefault doesn't exist
                (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
              }}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&controls=${controls ? 1 : 0}&modestbranding=1&playsinline=1&rel=0`}
        className="w-full h-full"
        allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
        frameBorder="0"
        allowFullScreen
      />
    </div>
  );
}
