import { AlbumGrid } from '../AlbumGrid'
import electronicsAlbum from "@assets/generated_images/Electronic_album_cover_art_f6a107a3.png"
import indieAlbum from "@assets/generated_images/Indie_rock_album_cover_99f5da07.png"
import jazzAlbum from "@assets/generated_images/Jazz_album_cover_design_d5be56c3.png"
import hiphopAlbum from "@assets/generated_images/Hip-hop_album_artwork_857d12ca.png"

export default function AlbumGridExample() {
  //todo: remove mock functionality - this will connect to real YouTube API data
  const mockAlbums = [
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
      title: "Neon Nights",
      artist: "Synthwave Collective",
      albumArt: electronicsAlbum,
      year: "2023"
    },
    {
      id: "6",
      title: "Sunset Sessions",
      artist: "The Velvet Underground",
      albumArt: indieAlbum,
      year: "2022"
    }
  ]

  const handleAlbumPlay = (albumId: string) => {
    console.log('Playing album:', albumId)
  }

  return (
    <div className="p-8">
      <AlbumGrid 
        albums={mockAlbums}
        onAlbumPlay={handleAlbumPlay}
        title="Recently Played"
      />
    </div>
  )
}