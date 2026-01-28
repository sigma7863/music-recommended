import { YouTubeVideo } from "@/types/preference";

interface VideoCardProps {
  video: YouTubeVideo;
  onPlay: (videoId: string) => void;
  isCurrentlyPlaying: boolean;
}

export default function VideoCard({ video, onPlay, isCurrentlyPlaying }: VideoCardProps) {
  const handleClick = () => {
    onPlay(video.videoId);
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 ${
        isCurrentlyPlaying ? "ring-2 ring-blue-500 shadow-lg" : ""
      }`}
      onClick={handleClick}
    >
      <div className="relative">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-48 object-cover"
        />
        {isCurrentlyPlaying && (
          <div className="absolute top-2 right-2 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center">
            <svg
              className="w-3 h-3 mr-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
            </svg>
            再生中
          </div>
        )}
        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
          <div className="bg-white bg-opacity-90 rounded-full p-3 opacity-0 hover:opacity-100 transition-opacity duration-200">
            <svg
              className="w-8 h-8 text-blue-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 text-sm">
          {video.title}
        </h3>
        <p className="text-gray-600 text-xs mb-2">
          {video.channelTitle}
        </p>
        {video.score !== undefined && (
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-xs text-gray-500 mr-1">マッチ度:</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-3 h-3 ${
                      i < Math.floor((video.score || 0) / 10)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
