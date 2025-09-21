import { Heart, Home, Plus, Search, Music, User, Library } from "lucide-react"
import { Button } from "../components/ui/button"
import { ScrollArea } from "../components/ui/scroll-area"
import { Separator } from "../components/ui/separator"


interface SidebarProps {
  currentPage: string
  onPageChange: (page: string) => void
}

export  function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const mainNavItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "search", label: "Search", icon: Search },
    { id: "library", label: "Your Library", icon: Library },
  ]

  //todo: remove mock functionality - this will connect to real playlists
  const mockPlaylists = [
    "Liked Songs",
    "My Playlist #1", 
    "Chill Vibes",
    "Workout Mix",
    "Road Trip",
    "Study Sessions"
  ]

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border h-full flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-bold font-serif text-sidebar-primary">
          HARMAN
        </h1>
      </div>

      <nav className="px-4 space-y-2">
        {mainNavItems.map((item) => (
          <Button
            key={item.id}
            variant={currentPage === item.id ? "secondary" : "ghost"}
            className="w-full justify-start gap-3"
            onClick={() => onPageChange(item.id)}
            data-testid={`button-nav-${item.id}`}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Button>
        ))}
      </nav>

      <Separator className="mx-4 my-4" />

      <div className="px-4 mb-4">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3"
          onClick={() => console.log('Create playlist triggered')}
          data-testid="button-create-playlist"
        >
          <Plus className="h-5 w-5" />
          Create Playlist
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3"
          onClick={() => onPageChange('favorites')}
          data-testid="button-liked-songs"
        >
          <Heart className="h-5 w-5" />
          Liked Songs
        </Button>
      </div>

      <ScrollArea className="flex-1 px-4">
        <div className="space-y-1">
          {mockPlaylists.slice(1).map((playlist, index) => (
            <Button
              key={index}
              variant="ghost"
              className="w-full justify-start text-sm text-muted-foreground hover:text-foreground"
              onClick={() => console.log(`Playlist clicked: ${playlist}`)}
              data-testid={`button-playlist-${index}`}
            >
              <Music className="h-4 w-4 mr-3" />
              {playlist}
            </Button>
          ))}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3"
          onClick={() => onPageChange('profile')}
          data-testid="button-profile"
        >
          <User className="h-5 w-5" />
          Profile
        </Button>
      </div>
    </div>
  )
}