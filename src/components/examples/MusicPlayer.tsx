import { MusicPlayer } from '../MusicPlayer'

export default function MusicPlayerExample() {
  return (
    <div className="h-screen relative">
      <div className="h-full bg-background" />
      <MusicPlayer />
    </div>
  )
}