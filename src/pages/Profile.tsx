import { useState } from "react"
import { User, Edit, Settings } from "lucide-react"
import { Button } from "../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { Textarea } from "../components/ui/textarea"
import { Switch } from "../components/ui/switch"

export function Profile() {
  //todo: remove mock functionality - this will connect to real user authentication
  const [isEditing, setIsEditing] = useState(false)
  const [userProfile, setUserProfile] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    bio: "Music enthusiast and playlist curator. Love discovering new sounds and sharing great music with others.",
    notifications: {
      newReleases: true,
      playlists: false,
      recommendations: true
    }
  })

  const handleSaveProfile = () => {
    setIsEditing(false)
    console.log('Profile saved:', userProfile)
  }

  const handleInputChange = (field: string, value: string) => {
    setUserProfile(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNotificationChange = (setting: string, enabled: boolean) => {
    setUserProfile(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [setting]: enabled
      }
    }))
  }

  const stats = [
    { label: "Playlists Created", value: "12" },
    { label: "Songs Liked", value: "847" },
    { label: "Hours Listened", value: "142" },
    { label: "Following", value: "23" }
  ]

  return (
    <div className="space-y-6 p-8 pb-32">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Profile</h1>
        <Button
          variant={isEditing ? "default" : "outline"}
          onClick={isEditing ? handleSaveProfile : () => setIsEditing(true)}
          data-testid="button-edit-profile"
        >
          {isEditing ? (
            <>Save Changes</>
          ) : (
            <>
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </>
          )}
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col items-center space-y-4">
                <Avatar className="w-24 h-24">
                  <AvatarImage src="" alt={userProfile.name} />
                  <AvatarFallback className="text-lg">
                    <User className="h-8 w-8" />
                  </AvatarFallback>
                </Avatar>
                
                {isEditing ? (
                  <div className="w-full space-y-3">
                    <div>
                      <Label htmlFor="name">Display Name</Label>
                      <Input
                        id="name"
                        value={userProfile.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={userProfile.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        data-testid="input-email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        rows={3}
                        value={userProfile.bio}
                        onChange={(e) => handleInputChange('bio', e.target.value)}
                        data-testid="input-bio"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-2">
                    <h2 className="text-xl font-bold" data-testid="text-profile-name">
                      {userProfile.name}
                    </h2>
                    <p className="text-sm text-muted-foreground" data-testid="text-profile-email">
                      {userProfile.email}
                    </p>
                    <p className="text-sm leading-relaxed" data-testid="text-profile-bio">
                      {userProfile.bio}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-primary" data-testid={`text-stat-value-${index}`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${index}`}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Notification Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>New Release Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified about new releases from your favorite artists
                  </p>
                </div>
                <Switch
                  checked={userProfile.notifications.newReleases}
                  onCheckedChange={(checked) => handleNotificationChange('newReleases', checked)}
                  data-testid="switch-new-releases"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Playlist Updates</Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified when playlists you follow are updated
                  </p>
                </div>
                <Switch
                  checked={userProfile.notifications.playlists}
                  onCheckedChange={(checked) => handleNotificationChange('playlists', checked)}
                  data-testid="switch-playlists"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Music Recommendations</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive personalized music recommendations
                  </p>
                </div>
                <Switch
                  checked={userProfile.notifications.recommendations}
                  onCheckedChange={(checked) => handleNotificationChange('recommendations', checked)}
                  data-testid="switch-recommendations"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}