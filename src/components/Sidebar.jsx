export default function Sidebar() {
  return (
    <aside className="w-60 bg-black p-5 flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-spotify-green">🎧 MOSC</h1>

      <nav className="flex flex-col gap-3 text-sm text-spotify-lightGray">
        <button className="text-left hover:text-white">Home</button>
        <button className="text-left hover:text-white">Top Charts</button>
        <button className="text-left hover:text-white">Your Playlists</button>
        <button className="text-left hover:text-white">Mood AI</button>
      </nav>

      <div className="mt-auto text-xs text-gray-500">
        © 2026 MOSC
      </div>
    </aside>
  )
}
