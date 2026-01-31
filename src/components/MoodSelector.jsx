import { useState } from "react"

const moods = [
  { id: "happy", label: "😊 Happy", color: "bg-yellow-400" },
  { id: "sad", label: "😢 Sad", color: "bg-blue-500" },
  { id: "chill", label: "😌 Chill", color: "bg-green-500" },
  { id: "focus", label: "🎧 Focus", color: "bg-purple-500" },
  { id: "energetic", label: "⚡ Energetic", color: "bg-red-500" },
]

export default function MoodSelector() {
  const [selectedMood, setSelectedMood] = useState(null)

  return (
    <div className="mb-10">
      <h3 className="text-xl font-semibold mb-4">
        🎭 How are you feeling right now?
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {moods.map((mood) => (
          <button
            key={mood.id}
            onClick={() => setSelectedMood(mood.id)}
            className={`
              h-24 rounded-xl flex items-center justify-center
              font-semibold text-black transition
              ${mood.color}
              ${
                selectedMood === mood.id
                  ? "ring-4 ring-white scale-105"
                  : "opacity-80 hover:opacity-100"
              }
            `}
          >
            {mood.label}
          </button>
        ))}
      </div>

      {selectedMood && (
        <p className="mt-4 text-spotify-lightGray">
          Selected mood: <span className="text-white font-medium">{selectedMood}</span>
        </p>
      )}
    </div>
  )
}
