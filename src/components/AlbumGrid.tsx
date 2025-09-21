import { Play } from "lucide-react"
import { Button } from "../components/ui/button"
import { Card, CardContent } from "../components/ui/card"

interface Album {
  id: string
  title: string
  artist: string
  albumArt: string
  year?: string
}

interface AlbumGridProps {
  albums: Album[]
  onAlbumPlay: (albumId: string) => void
  title?: string
}

export function AlbumGrid({ albums, onAlbumPlay, title = "Albums" }: AlbumGridProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {albums.map((album) => (
          <Card 
            key={album.id} 
            className="group hover-elevate border-card-border bg-card/50 transition-all"
            data-testid={`card-album-${album.id}`}
          >
            <CardContent className="p-4">
              <div className="relative mb-4">
                <img
                  src={album.albumArt}
                  alt={album.title}
                  className="w-full aspect-square object-cover rounded-md"
                />
                <Button
                  size="icon"
                  className="absolute bottom-2 right-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                  onClick={() => {
                    onAlbumPlay(album.id)
                    console.log('Album play triggered:', album.id)
                  }}
                  data-testid={`button-play-album-${album.id}`}
                >
                  <Play className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-sm truncate" data-testid={`text-album-title-${album.id}`}>
                  {album.title}
                </h3>
                <p className="text-sm text-muted-foreground truncate" data-testid={`text-album-artist-${album.id}`}>
                  {album.artist}
                </p>
                {album.year && (
                  <p className="text-xs text-muted-foreground" data-testid={`text-album-year-${album.id}`}>
                    {album.year}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}