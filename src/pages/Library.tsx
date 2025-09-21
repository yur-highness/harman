import { useState } from "react"
import { Plus, List, Grid3X3 } from "lucide-react"
import { Button } from "../components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs"
import { AlbumGrid } from "../components/AlbumGrid"
import { TrackList } from "../components/TrackList"
import { Card, CardContent } from "../components/ui/card"
import electronicsAlbum from "../assets/Electronic_album_cover_art_f6a107a3.png"
import indieAlbum from "../assets/Indie_rock_album_cover_99f5da07.png"
import jazzAlbum from "../assets/Jazz_album_cover_design_d5be56c3.png"
import hiphopAlbum from "../assets/Hip-hop_album_artwork_857d12ca.png"

export function Library() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  //todo: remove mock functionality - this will connect to real user playlists and data
  const mockPlaylists = [
    {
      id: "playlist-1",
      title: "My Playlist #1",
      artist: "25 songs",
      albumArt: electronicsAlbum,
      year: ""
    },
    {
      id: "playlist-2", 
      title: "Chill Vibes",
      artist: "18 songs", 
      albumArt: indieAlbum,
      year: ""
    },
    {
      id: "playlist-3",
      title: "Workout Mix",
      artist: "32 songs",
      albumArt: hiphopAlbum,
      year: ""
    },
    {
      id: "playlist-4",
      title: "Study Sessions",
      artist: "12 songs",
      albumArt: jazzAlbum,
      year: ""
    }
  ]

  const mockLikedSongs = [
    {
      id: "liked-1",
      title: "Digital Dreams",
      artist: "Synthwave Collective",
      album: "Neon Nights",
      duration: "4:23",
      albumArt: electronicsAlbum,
    },
    {
      id: "liked-2",
      title: "Golden Hour", 
      artist: "The Velvet Underground",
      album: "Sunset Sessions",
      duration: "3:47",
      albumArt: indieAlbum,
    },
    {
      id: "liked-3",
      title: "Midnight Jazz",
      artist: "Miles Davis Trio", 
      album: "Blue Notes",
      duration: "6:12",
      albumArt: jazzAlbum,
    }
  ]

  const handlePlaylistPlay = (playlistId: string) => {
    console.log('Playing playlist:', playlistId)
  }

  const handleTrackPlay = (trackId: string) => {
    console.log('Playing track:', trackId)
  }

  const handleCreatePlaylist = () => {
    console.log('Create playlist triggered')
  }

  return (
    <div className="space-y-6 p-8 pb-32">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Your Library</h1>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            data-testid="button-view-mode"
          >
            {viewMode === 'grid' ? <List className="h-5 w-5" /> : <Grid3X3 className="h-5 w-5" />}
          </Button>
          <Button
            onClick={handleCreatePlaylist}
            data-testid="button-create-new-playlist"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Playlist
          </Button>
        </div>
      </div>

      <Tabs defaultValue="playlists" className="w-full">
        <TabsList data-testid="tabs-library">
          <TabsTrigger value="playlists" data-testid="tab-playlists">Playlists</TabsTrigger>
          <TabsTrigger value="liked" data-testid="tab-liked">Liked Songs</TabsTrigger>
          <TabsTrigger value="albums" data-testid="tab-library-albums">Albums</TabsTrigger>
        </TabsList>

        <TabsContent value="playlists" className="space-y-6">
          {viewMode === 'grid' ? (
            <AlbumGrid
              albums={mockPlaylists}
              onAlbumPlay={handlePlaylistPlay}
              title=""
            />
          ) : (
            <div className="space-y-2">
              {mockPlaylists.map((playlist) => (
                <Card key={playlist.id} className="hover-elevate">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={playlist.albumArt}
                        alt={playlist.title}
                        className="w-16 h-16 rounded object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate" data-testid={`text-playlist-title-${playlist.id}`}>
                          {playlist.title}
                        </h3>
                        <p className="text-sm text-muted-foreground truncate" data-testid={`text-playlist-info-${playlist.id}`}>
                          {playlist.artist}
                        </p>
                      </div>
                      <Button
                        onClick={() => handlePlaylistPlay(playlist.id)}
                        data-testid={`button-play-playlist-${playlist.id}`}
                      >
                        Play
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="liked">
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-6 bg-gradient-to-b from-primary/20 to-background/50 rounded-lg">
              <div className="w-32 h-32 bg-gradient-to-br from-primary to-primary/60 rounded-lg flex items-center justify-center">
                <span className="text-4xl">♥️</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Liked Songs</h2>
                <p className="text-muted-foreground">{mockLikedSongs.length} songs</p>
              </div>
            </div>
            <TrackList
              tracks={mockLikedSongs}
              onTrackPlay={handleTrackPlay}
            />
          </div>
        </TabsContent>

        <TabsContent value="albums">
          <div className="text-center py-16 text-muted-foreground">
            <p>No saved albums yet</p>
            <p className="text-sm">Albums you save will appear here</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}