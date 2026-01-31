import MoodSelector from "../components/MoodSelector"
import Section from "../components/Section"
import SongCard from "../components/SongCard"

export default function Home() {
  return (
    <div className="p-6 overflow-y-auto">
      <MoodSelector />

      <Section title="🔥 Top Charts Vietnam">
        {Array.from({ length: 5 }).map((_, i) => (
          <SongCard
            key={i}
            title={`Top VN #${i + 1}`}
            subtitle="Vietnam • Trending"
          />
        ))}
      </Section>

      <Section title="🌍 Global Top Hits">
        {Array.from({ length: 5 }).map((_, i) => (
          <SongCard
            key={i}
            title={`Global Hit #${i + 1}`}
            subtitle="Worldwide"
          />
        ))}
      </Section>
    </div>
  )
}
