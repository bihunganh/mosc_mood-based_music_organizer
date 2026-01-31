export const mockPlaylistsByMood = {
  happy: [
    {
      id: "1",
      title: "Happy",
      artist: "Pharrell Williams",
      spotifyUrl: "https://open.spotify.com/track/60nZcImufyMA1MKQY3dcCH"
    },
    {
      id: "2",
      title: "Good as Hell",
      artist: "Lizzo",
      spotifyUrl: "https://open.spotify.com/track/6K4t31amVTZDgR3sKmwUJJ"
    }
  ],
  sad: [
    {
      id: "3",
      title: "Someone Like You",
      artist: "Adele",
      spotifyUrl: "https://open.spotify.com/track/4kflIGfjdZJW4ot2ioixTB"
    },
    {
      id: "4",
      title: "Fix You",
      artist: "Coldplay",
      spotifyUrl: "https://open.spotify.com/track/7LVHVU3tWfcxj5aiPFEW4Q"
    }
  ],
  chill: [
    {
      id: "5",
      title: "Sunset Lover",
      artist: "Petit Biscuit",
      spotifyUrl: "https://open.spotify.com/track/0hNduWmlWmEmuwEFcYvRu1"
    }
  ],
  focus: [
    {
      id: "6",
      title: "Weightless",
      artist: "Marconi Union",
      spotifyUrl: "https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh"
    }
  ],
  energetic: [
    {
      id: "7",
      title: "Believer",
      artist: "Imagine Dragons",
      spotifyUrl: "https://open.spotify.com/track/0pqnGHJpmpxLKifKRmU6WP"
    }
  ]
}

export const getPlaylistByMood = (mood) => {
  return mockPlaylistsByMood[mood] || []
}
