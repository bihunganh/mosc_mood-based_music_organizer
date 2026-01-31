function ModeToggle({ mode, onChange }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <button
        onClick={() => onChange("spotify")}
        disabled={mode === "spotify"}
        style={{ marginRight: 10 }}
      >
        Spotify Mode
      </button>

      <button
        onClick={() => onChange("local")}
        disabled={mode === "local"}
      >
        Local Music Mode
      </button>
    </div>
  )
}

export default ModeToggle
