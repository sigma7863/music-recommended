export type Preference = {
  genres: string[];
  mood: "chill" | "dark" | "happy";
  energy: number; // 0〜100
};

export type YouTubeVideo = {
  videoId: string;
  title: string;
  description: string;
  channelTitle: string;
  thumbnail: string;
  score?: number;
};
