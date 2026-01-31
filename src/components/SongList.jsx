function SongList({ songs }) {
  if (songs.length === 0) {
    return <p>No songs found for this mood.</p>
  }

  return (
    <ul>
      {songs.map((song) => (
        <li key={song.id} style={{ marginBottom: 10 }}>
          <strong>{song.title}</strong> – {song.artist}
          <br />
          <a
            href={song.spotifyUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open in Spotify
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SongList
