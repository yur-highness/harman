import { useState } from "react"
import { SearchBar } from "../components/SearchBar"
import { AlbumGrid } from "../components/AlbumGrid" 
import { TrackList } from "../components/TrackList"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs"
import electronicsAlbum from "../assets/Electronic_album_cover_art_f6a107a3.png"
import indieAlbum from "../assets/Indie_rock_album_cover_99f5da07.png"
import jazzAlbum from "../assets/Jazz_album_cover_design_d5be56c3.png"
import hiphopAlbum from "../assets/Hip-hop_album_artwork_857d12ca.png"

export function Search() {
  const [searchQuery, setSearchQuery] = useState("")
  const [hasSearched, setHasSearched] = useState(false)

  //todo: remove mock functionality - this will connect to real YouTube API
  const mockSearchResults = {
    tracks: [
      {
        id: "search-1",
        title: "Synthwave Dreams",
        artist: "Electronic Artist",
        album: "Digital Future",
        duration: "4:15",
        albumArt: electronicsAlbum,
      },
      {
        id: "search-2", 
        title: "Indie Vibes",
        artist: "Alternative Band",
        album: "Modern Sound",
        duration: "3:42",
        albumArt: indieAlbum,
      },
      {
        id: "search-3",
        title: "Jazz Fusion",
        artist: "Contemporary Jazz",
        album: "Smooth Sessions", 
        duration: "5:28",
        albumArt: jazzAlbum,
      }
    ],
    albums: [
      {
        id: "album-1",
        title: "Digital Future",
        artist: "Electronic Artist",
        albumArt: electronicsAlbum,
        year: "2023"
      },
      {
        id: "album-2", 
        title: "Modern Sound",
        artist: "Alternative Band",
        albumArt: indieAlbum,
        year: "2023"
      }
    ]
  }

  const browseCategories = [
    {
      id: "electronic",
      title: "Electronic",
      artist: "Trending now",
      albumArt: electronicsAlbum,
      year: ""
    },
    {
      id: "indie",
      title: "Indie Rock", 
      artist: "Alternative hits",
      albumArt: indieAlbum,
      year: ""
    },
    {
      id: "jazz",
      title: "Jazz",
      artist: "Smooth classics",
      albumArt: jazzAlbum,
      year: ""
    },
    {
      id: "hiphop",
      title: "Hip Hop",
      artist: "Urban beats",
      albumArt: hiphopAlbum,
      year: ""
    }
  ]

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setHasSearched(query.length > 0)
    console.log('Search performed:', query)
  }

  const handleTrackPlay = (trackId: string) => {
    console.log('Playing track:', trackId)
  }

  const handleAlbumPlay = (albumId: string) => {
    console.log('Playing album/category:', albumId)
  }

  return (
    <div className="space-y-6 p-8 pb-32">
      <div className="space-y-6">
        <SearchBar onSearch={handleSearch} />

        {!hasSearched ? (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Browse All</h2>
            <AlbumGrid
              albums={browseCategories}
              onAlbumPlay={handleAlbumPlay}
              title=""
            />
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Search results for "{searchQuery}"</h2>
            
            <Tabs defaultValue="all" className="w-full">
              <TabsList data-testid="tabs-search">
                <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
                <TabsTrigger value="songs" data-testid="tab-songs">Songs</TabsTrigger>
                <TabsTrigger value="albums" data-testid="tab-albums">Albums</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Top Results</h3>
                  <TrackList
                    tracks={mockSearchResults.tracks}
                    onTrackPlay={handleTrackPlay}
                  />
                </div>
                
                <AlbumGrid
                  albums={mockSearchResults.albums}
                  onAlbumPlay={handleAlbumPlay}
                  title="Albums"
                />
              </TabsContent>
              
              <TabsContent value="songs">
                <TrackList
                  tracks={mockSearchResults.tracks}
                  onTrackPlay={handleTrackPlay}
                />
              </TabsContent>
              
              <TabsContent value="albums">
                <AlbumGrid
                  albums={mockSearchResults.albums}
                  onAlbumPlay={handleAlbumPlay}
                  title=""
                />
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  )
}