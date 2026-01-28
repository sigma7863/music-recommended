"use client";

import { useEffect, useRef } from "react";

interface YouTubePlayerProps {
  videoId: string | null;
  onReady?: () => void;
}

declare global {
  interface Window {
    onYouTubeIframeAPIReady: () => void;
    YT: any;
  }
}

export default function YouTubePlayer({ videoId, onReady }: YouTubePlayerProps) {
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // YouTube IFrame API の読み込み
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    }

    // API準備完了時のコールバック
    window.onYouTubeIframeAPIReady = () => {
      if (containerRef.current && !playerRef.current) {
        playerRef.current = new window.YT.Player(containerRef.current, {
          height: "390",
          width: "100%",
          videoId: videoId || "",
          playerVars: {
            autoplay: 1,
            controls: 1,
            modestbranding: 1,
            rel: 0,
            showinfo: 0,
          },
          events: {
            onReady: () => {
              onReady?.();
            },
            onStateChange: (event: any) => {
              // 動画終了時に次の動画を自動再生するロジックをここに追加可能
            },
          },
        });
      }
    };

    // すでにAPIが読み込まれている場合
    if (window.YT && window.YT.Player && containerRef.current && !playerRef.current) {
      playerRef.current = new window.YT.Player(containerRef.current, {
        height: "390",
        width: "100%",
        videoId: videoId || "",
        playerVars: {
          autoplay: 1,
          controls: 1,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
        },
        events: {
          onReady: () => {
            onReady?.();
          },
        },
      });
    }
  }, [onReady]);

  // videoIdが変更されたら動画を切り替え
  useEffect(() => {
    if (playerRef.current && videoId) {
      playerRef.current.loadVideoById(videoId);
    }
  }, [videoId]);

  return (
    <div className="bg-black rounded-lg overflow-hidden shadow-lg">
      <div className="aspect-video">
        <div ref={containerRef} className="w-full h-full" />
      </div>
      {!videoId && (
        <div className="aspect-video flex items-center justify-center bg-gray-900">
          <div className="text-center">
            <div className="text-gray-400 mb-2">
              <svg
                className="w-16 h-16 mx-auto"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </div>
            <p className="text-gray-400">曲を選択して再生</p>
          </div>
        </div>
      )}
    </div>
  );
}
