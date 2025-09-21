import { useState } from "react"
import { Heart, MoreHorizontal, Play, Clock } from "lucide-react"
import { Button } from "../components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table"
// import electronicsAlbum from "@assets/generated_images/Electronic_album_cover_art_f6a107a3.png"
// import indieAlbum from "@assets/generated_images/Indie_rock_album_cover_99f5da07.png"
// import jazzAlbum from "@assets/generated_images/Jazz_album_cover_design_d5be56c3.png"
// import hiphopAlbum from "@assets/generated_images/Hip-hop_album_artwork_857d12ca.png"

interface Track {
  id: string
  title: string
  artist: string
  album: string
  duration: string
  albumArt: string
  isLiked?: boolean
}

interface TrackListProps {
  tracks: Track[]
  onTrackPlay: (trackId: string) => void
  onTrackLike?: (trackId: string) => void
  showAlbumArt?: boolean
}

export function TrackList({ tracks, onTrackPlay, onTrackLike, showAlbumArt = true }: TrackListProps) {
  const [likedTracks, setLikedTracks] = useState<Set<string>>(new Set())
  const [hoveredTrack, setHoveredTrack] = useState<string | null>(null)

  const handleLike = (trackId: string) => {
    setLikedTracks(prev => {
      const newSet = new Set(prev)
      if (newSet.has(trackId)) {
        newSet.delete(trackId)
      } else {
        newSet.add(trackId)
      }
      return newSet
    })
    onTrackLike?.(trackId)
    console.log('Track liked/unliked:', trackId)
  }

  const formatDuration = (duration: string) => {
    return duration
  }

  return (
    <div className="space-y-1">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-muted/50">
            <TableHead className="w-12">#</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Album</TableHead>
            <TableHead className="w-12">
              <Clock className="h-4 w-4" />
            </TableHead>
            <TableHead className="w-12"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tracks.map((track, index) => (
            <TableRow
              key={track.id}
              className="border-border hover:bg-muted/50 group"
              onMouseEnter={() => setHoveredTrack(track.id)}
              onMouseLeave={() => setHoveredTrack(null)}
              data-testid={`row-track-${track.id}`}
            >
              <TableCell className="font-mono text-sm text-muted-foreground">
                <div className="flex items-center justify-center">
                  {hoveredTrack === track.id ? (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onTrackPlay(track.id)}
                      className="h-6 w-6"
                      data-testid={`button-play-${track.id}`}
                    >
                      <Play className="h-3 w-3" />
                    </Button>
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  {showAlbumArt && (
                    <img
                      src={track.albumArt}
                      alt={track.album}
                      className="w-10 h-10 rounded object-cover flex-shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="font-medium truncate" data-testid={`text-title-${track.id}`}>
                      {track.title}
                    </p>
                    <p className="text-sm text-muted-foreground truncate" data-testid={`text-artist-${track.id}`}>
                      {track.artist}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-muted-foreground" data-testid={`text-album-${track.id}`}>
                {track.album}
              </TableCell>
              <TableCell className="text-muted-foreground font-mono text-sm" data-testid={`text-duration-${track.id}`}>
                {formatDuration(track.duration)}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleLike(track.id)}
                    className="h-8 w-8"
                    data-testid={`button-like-${track.id}`}
                  >
                    <Heart className={`h-4 w-4 ${likedTracks.has(track.id) ? 'fill-primary text-primary' : ''}`} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => console.log('More options:', track.id)}
                    className="h-8 w-8"
                    data-testid={`button-more-${track.id}`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}