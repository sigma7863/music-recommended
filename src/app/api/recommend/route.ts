import { NextRequest, NextResponse } from "next/server";
import { Preference, YouTubeVideo } from "@/types/preference";

export async function POST(request: NextRequest) {
  try {
    const preference: Preference = await request.json();
    
    // YouTube Data API v3 の検索クエリを生成
    const query = generateSearchQuery(preference);
    
    // YouTube API で検索
    const videos = await searchYouTube(query);
    
    // スコアリングで並び替え
    const scoredVideos = scoreVideos(videos, preference);
    
    return NextResponse.json({ videos: scoredVideos.slice(0, 8) });
  } catch (error) {
    console.error("Error in recommend API:", error);
    return NextResponse.json(
      { error: "Failed to fetch recommendations" },
      { status: 500 }
    );
  }
}

function generateSearchQuery(preference: Preference): string {
  const { genres, mood, energy } = preference;
  
  let query = genres.join(" ");
  
  // ムードを追加
  query += ` ${mood}`;
  
  // エネルギーレベルに基づいてキーワードを追加
  if (energy < 30) {
    query += " calm relaxing";
  } else if (energy < 70) {
    query += " moderate upbeat";
  } else {
    query += " high energy energetic";
  }
  
  query += " music";
  
  return query;
}

async function searchYouTube(query: string): Promise<YouTubeVideo[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  
  if (!apiKey) {
    throw new Error("YouTube API key is not configured");
  }
  
  const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodeURIComponent(query)}&maxResults=20&videoCategoryId=10&key=${apiKey}`;
  
  const response = await fetch(searchUrl);
  
  if (!response.ok) {
    throw new Error(`YouTube API error: ${response.statusText}`);
  }
  
  const data = await response.json();
  
  return data.items.map((item: any) => ({
    videoId: item.id.videoId,
    title: item.snippet.title,
    description: item.snippet.description,
    channelTitle: item.snippet.channelTitle,
    thumbnail: item.snippet.thumbnails.medium.url,
  }));
}

function scoreVideos(videos: YouTubeVideo[], preference: Preference): YouTubeVideo[] {
  return videos
    .map(video => ({
      ...video,
      score: calculateScore(video, preference)
    }))
    .sort((a, b) => (b.score || 0) - (a.score || 0));
}

function calculateScore(video: YouTubeVideo, preference: Preference): number {
  let score = 0;
  const { genres, mood, energy } = preference;
  const title = video.title.toLowerCase();
  const description = video.description.toLowerCase();
  
  // ジャンルの一致
  genres.forEach(genre => {
    if (title.includes(genre)) score += 3;
    if (description.includes(genre)) score += 2;
  });
  
  // ムードの一致
  if (title.includes(mood)) score += 2;
  if (description.includes(mood)) score += 1;
  
  // エネルギーレベルに基づくキーワード
  if (energy < 30) {
    if (title.includes("calm") || title.includes("relaxing") || title.includes("chill")) score += 2;
    if (description.includes("calm") || description.includes("relaxing")) score += 1;
  } else if (energy >= 70) {
    if (title.includes("energetic") || title.includes("upbeat") || title.includes("high energy")) score += 2;
    if (description.includes("energetic") || description.includes("upbeat")) score += 1;
  }
  
  // ミックスやプレイリストを優先
  if (title.includes("mix") || title.includes("playlist") || title.includes("radio")) {
    score += 1;
  }
  
  // 長いコンテンツを優先（30分以上）
  if (description.includes("hour") || description.includes("minutes") || description.includes("30min")) {
    score += 1;
  }
  
  return score;
}
