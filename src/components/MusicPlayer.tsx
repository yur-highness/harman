import { useState } from "react"
import { Heart, Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2 } from "lucide-react"
import { Button } from "../components/ui/button"
import { Slider } from "../components/ui/slider"

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isShuffle, setIsShuffle] = useState(false)
  const [repeatMode, setRepeatMode] = useState(0) // 0: off, 1: all, 2: one
  const [isLiked, setIsLiked] = useState(false)
  const [progress, setProgress] = useState([23])
  const [volume, setVolume] = useState([75])

  //todo: remove mock functionality - this will connect to real track data
  const mockTrack = {
    title: "Midnight City",
    artist: "M83", 
    album: "Hurry Up, We're Dreaming",
    duration: 240, // seconds
    currentTime: 55
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4">
      <div className="flex items-center justify-between max-w-screen-xl mx-auto">
        {/* Currently Playing */}
        <div className="flex items-center gap-4 min-w-0 w-80">
          <div className="w-14 h-14 bg-muted rounded-md flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium truncate" data-testid="text-track-title">
              {mockTrack.title}
            </p>
            <p className="text-xs text-muted-foreground truncate" data-testid="text-track-artist">
              {mockTrack.artist}
            </p>
          </div>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsLiked(!isLiked)}
            data-testid="button-like-track"
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-primary text-primary' : ''}`} />
          </Button>
        </div>

        {/* Player Controls */}
        <div className="flex-1 max-w-2xl px-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setIsShuffle(!isShuffle)}
              data-testid="button-shuffle"
            >
              <Shuffle className={`h-4 w-4 ${isShuffle ? 'text-primary' : ''}`} />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => console.log('Previous track')}
              data-testid="button-previous"
            >
              <SkipBack className="h-5 w-5" />
            </Button>
            <Button 
              size="icon"
              onClick={() => setIsPlaying(!isPlaying)}
              className="rounded-full"
              data-testid="button-play-pause"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => console.log('Next track')}
              data-testid="button-next"
            >
              <SkipForward className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setRepeatMode((repeatMode + 1) % 3)}
              data-testid="button-repeat"
            >
              <Repeat className={`h-4 w-4 ${repeatMode > 0 ? 'text-primary' : ''}`} />
            </Button>
          </div>
          
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span data-testid="text-current-time">
              {formatTime(mockTrack.currentTime)}
            </span>
            <Slider
              value={progress}
              onValueChange={setProgress}
              max={100}
              step={1}
              className="flex-1"
              data-testid="slider-progress"
            />
            <span data-testid="text-total-time">
              {formatTime(mockTrack.duration)}
            </span>
          </div>
        </div>

        {/* Volume & Additional Controls */}
        <div className="flex items-center gap-2 w-80 justify-end">
          <Volume2 className="h-4 w-4 text-muted-foreground" />
          <Slider
            value={volume}
            onValueChange={setVolume}
            max={100}
            step={1}
            className="w-24"
            data-testid="slider-volume"
          />
        </div>
      </div>
    </div>
  )
}