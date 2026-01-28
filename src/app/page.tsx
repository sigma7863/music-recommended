"use client";

import { useState } from "react";
import PreferenceForm from "@/components/PreferenceForm";
import YouTubePlayer from "@/components/YouTubePlayer";
import VideoCard from "@/components/VideoCard";
import { Preference, YouTubeVideo } from "@/types/preference";

export default function Home() {
  const [preference, setPreference] = useState<Preference>({
    genres: ["lofi", "ambient"],
    mood: "chill",
    energy: 30,
  });
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePreferenceChange = (newPreference: Preference) => {
    setPreference(newPreference);
  };

  const handleGenerateRecommendations = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(preference),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch recommendations");
      }

      const data = await response.json();
      setVideos(data.videos);
      
      // 最初の動画を自動再生
      if (data.videos.length > 0) {
        setCurrentVideoId(data.videos[0].videoId);
      }
    } catch (error) {
      console.error("Error fetching recommendations:", error);
      // エラーメッセージを表示することも検討
    } finally {
      setLoading(false);
    }
  };

  const handleVideoPlay = (videoId: string) => {
    setCurrentVideoId(videoId);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* ヘッダー */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🎧 Music Finder
          </h1>
          <p className="text-gray-600">
            好みに合う音楽を見つけて、その場で再生
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左側：設定パネル */}
          <div className="lg:col-span-1">
            <PreferenceForm
              onPreferenceChange={handlePreferenceChange}
              onGenerateRecommendations={handleGenerateRecommendations}
            />
            
            {loading && (
              <div className="bg-white rounded-lg shadow-md p-6 mt-4">
                <div className="text-center">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <p className="mt-2 text-gray-600">おすすめを生成中...</p>
                </div>
              </div>
            )}
          </div>

          {/* 右側：プレイヤーと動画リスト */}
          <div className="lg:col-span-2 space-y-8">
            {/* YouTubeプレイヤー */}
            <YouTubePlayer videoId={currentVideoId} />

            {/* 動画リスト */}
            {videos.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  🎵 おすすめ曲
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {videos.map((video) => (
                    <VideoCard
                      key={video.videoId}
                      video={video}
                      onPlay={handleVideoPlay}
                      isCurrentlyPlaying={video.videoId === currentVideoId}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* 初回表示時のメッセージ */}
            {videos.length === 0 && !loading && (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <div className="text-gray-400 mb-4">
                  <svg
                    className="w-16 h-16 mx-auto"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  音楽を探そう
                </h3>
                <p className="text-gray-600">
                  左側のパネルで好みを選んで「おすすめ生成」ボタンを押してください
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
