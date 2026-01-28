"use client";

import { useState } from "react";
import { Preference } from "@/types/preference";

const genres = [
  { id: "lofi", label: "Lofi" },
  { id: "ambient", label: "Ambient" },
  { id: "electronic", label: "Electronic" },
  { id: "jazz", label: "Jazz" },
  { id: "rock", label: "Rock" },
  { id: "pop", label: "Pop" },
  { id: "classical", label: "Classical" },
  { id: "hiphop", label: "Hip Hop" },
];

const moods = [
  { id: "chill", label: "Chill" },
  { id: "dark", label: "Dark" },
  { id: "happy", label: "Happy" },
];

interface PreferenceFormProps {
  onPreferenceChange: (preference: Preference) => void;
  onGenerateRecommendations: () => void;
}

export default function PreferenceForm({
  onPreferenceChange,
  onGenerateRecommendations,
}: PreferenceFormProps) {
  const [preference, setPreference] = useState<Preference>({
    genres: ["lofi", "ambient"],
    mood: "chill",
    energy: 30,
  });

  const handleGenreToggle = (genre: string) => {
    const newGenres = preference.genres.includes(genre)
      ? preference.genres.filter((g) => g !== genre)
      : [...preference.genres, genre];
    
    const newPreference = { ...preference, genres: newGenres };
    setPreference(newPreference);
    onPreferenceChange(newPreference);
  };

  const handleMoodChange = (mood: Preference["mood"]) => {
    const newPreference = { ...preference, mood };
    setPreference(newPreference);
    onPreferenceChange(newPreference);
  };

  const handleEnergyChange = (energy: number) => {
    const newPreference = { ...preference, energy };
    setPreference(newPreference);
    onPreferenceChange(newPreference);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">🎧 Music Preferences</h2>
      
      {/* Genres */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-700">Genres</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {genres.map((genre) => (
            <label
              key={genre.id}
              className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded"
            >
              <input
                type="checkbox"
                checked={preference.genres.includes(genre.id)}
                onChange={() => handleGenreToggle(genre.id)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
              />
              <span className="text-gray-700">{genre.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Mood */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-700">Mood</h3>
        <div className="flex space-x-4">
          {moods.map((mood) => (
            <label
              key={mood.id}
              className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-3 rounded-lg border-2 transition-colors"
              style={{
                borderColor: preference.mood === mood.id ? "#3B82F6" : "#E5E7EB",
                backgroundColor: preference.mood === mood.id ? "#EFF6FF" : "transparent",
              }}
            >
              <input
                type="radio"
                name="mood"
                value={mood.id}
                checked={preference.mood === mood.id}
                onChange={() => handleMoodChange(mood.id as Preference["mood"])}
                className="sr-only"
              />
              <span className="text-gray-700 font-medium">{mood.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Energy */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-700">
          Energy Level: {preference.energy}
        </h3>
        <div className="relative">
          <input
            type="range"
            min="0"
            max="100"
            value={preference.energy}
            onChange={(e) => handleEnergyChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #3B82F6 0%, #3B82F6 ${preference.energy}%, #E5E7EB ${preference.energy}%, #E5E7EB 100%)`,
            }}
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Calm</span>
            <span>Moderate</span>
            <span>High Energy</span>
          </div>
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={onGenerateRecommendations}
        className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg"
      >
        🎵 Generate Recommendations
      </button>
    </div>
  );
}
