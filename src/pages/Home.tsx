import { AlbumGrid } from "../components/AlbumGrid"
import { TrackList } from "../components/TrackList"
import electronicsAlbum from "../assets/Electronic_album_cover_art_f6a107a3.png"
import indieAlbum from "../assets/Indie_rock_album_cover_99f5da07.png"
import jazzAlbum from "../assets/Jazz_album_cover_design_d5be56c3.png"
import hiphopAlbum from "../assets/Hip-hop_album_artwork_857d12ca.png"

export function Home() {
  //todo: remove mock functionality - this will connect to real YouTube API data
  const mockRecentAlbums = [
    {
      id: "1",
      title: "Neon Nights",
      artist: "Synthwave Collective", 
      albumArt: electronicsAlbum,
      year: "2023"
    },
    {
      id: "2",
      title: "Sunset Sessions", 
      artist: "The Velvet Underground",
      albumArt: indieAlbum,
      year: "2022"
    },
    {
      id: "3",
      title: "Blue Notes",
      artist: "Miles Davis Trio",
      albumArt: jazzAlbum,
      year: "2021"
    },
    {
      id: "4",
      title: "City Lights",
      artist: "Urban Poets",
      albumArt: hiphopAlbum,
      year: "2023"
    },
    {
      id: "5",
      title: "Digital Waves",
      artist: "Synthwave Collective",
      albumArt: electronicsAlbum,
      year: "2023"
    },
    {
      id: "6",
      title: "Golden Hour",
      artist: "Indie Collective",
      albumArt: indieAlbum,
      year: "2022"
    }
  ]

  const mockRecentTracks = [
    {
      id: "1",
      title: "Digital Dreams",
      artist: "Synthwave Collective",
      album: "Neon Nights", 
      duration: "4:23",
      albumArt: electronicsAlbum,
    },
    {
      id: "2",
      title: "Golden Hour",
      artist: "The Velvet Underground", 
      album: "Sunset Sessions",
      duration: "3:47",
      albumArt: indieAlbum,
    },
    {
      id: "3", 
      title: "Midnight Jazz",
      artist: "Miles Davis Trio",
      album: "Blue Notes",
      duration: "6:12", 
      albumArt: jazzAlbum,
    },
    {
      id: "4",
      title: "Street Symphony", 
      artist: "Urban Poets",
      album: "City Lights",
      duration: "3:29",
      albumArt: hiphopAlbum,
    }
  ]

  const handleAlbumPlay = (albumId: string) => {
    console.log('Playing album:', albumId)
  }

  const handleTrackPlay = (trackId: string) => {
    console.log('Playing track:', trackId)
  }

  return (
    <div className="space-y-8 p-8 pb-32">
      <div>
        <h1 className="text-3xl font-bold font-serif mb-2">Good evening</h1>
        <p className="text-muted-foreground">Welcome back to your music</p>
      </div>

      <AlbumGrid
        albums={mockRecentAlbums}
        onAlbumPlay={handleAlbumPlay}
        title="Recently Played"
      />

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Recently Played Songs</h2>
        <TrackList
          tracks={mockRecentTracks}
          onTrackPlay={handleTrackPlay}
          showAlbumArt={true}
        />
      </div>
    </div>
  )
}