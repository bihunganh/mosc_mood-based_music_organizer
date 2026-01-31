export default function SongCard({ title, subtitle }) {
  return (
    <div className="bg-spotify-gray p-4 rounded-lg hover:bg-[#282828] transition cursor-pointer">
      <div className="w-full aspect-square bg-gray-700 rounded mb-3" />
      <h4 className="font-medium text-sm truncate">{title}</h4>
      <p className="text-xs text-spotify-lightGray truncate">{subtitle}</p>
    </div>
  )
}
