import { TrackList } from '../TrackList'
import electronicsAlbum from "../../assets/Electronic_album_cover_art_f6a107a3.png"
import indieAlbum from "../../assets/generated_images/Indie_rock_album_cover_99f5da07.png"
import jazzAlbum from "../../assets/generated_images/Jazz_album_cover_design_d5be56c3.png"
import hiphopAlbum from "../../assets/generated_images/Hip-hop_album_artwork_857d12ca.png"

export default function TrackListExample() {
  //todo: remove mock functionality - this will connect to real YouTube API data
  const mockTracks = [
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
    },
  ]

  const handleTrackPlay = (trackId: string) => {
    console.log('Playing track:', trackId)
  }

  const handleTrackLike = (trackId: string) => {
    console.log('Liked/unliked track:', trackId)
  }

  return (
    <div className="p-8">
      <TrackList 
        tracks={mockTracks} 
        onTrackPlay={handleTrackPlay}
        onTrackLike={handleTrackLike}
      />
    </div>
  )
}