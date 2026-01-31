export default function Header() {
  return (
    <header className="h-16 px-6 flex items-center justify-between bg-spotify-gray">
      <h2 className="text-lg font-semibold">Good evening 🎶</h2>

      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gray-600" />
        <span className="text-sm">User</span>
      </div>
    </header>
  )
}
