import { Button } from "../components/ui/button"
import { Card, CardContent } from "../components/ui/card"
import { Music, Heart, List, Search } from "lucide-react"
import Header from "../components/Header"

export function Landing() {
  const features = [
    {
      icon: Search,
      title: "Discover Music",
      description: "Search and explore millions of tracks from YouTube"
    },
    {
      icon: Heart,
      title: "Save Favorites",
      description: "Like your favorite songs and access them anytime"
    },
    {
      icon: List,
      title: "Create Playlists",
      description: "Organize your music into custom playlists"
    },
    {
      icon: Music,
      title: "Stream Anywhere",
      description: "Enjoy your music with a beautiful, intuitive interface"
    }
  ]

  return (
    
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
  
    <Header />
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold font-serif bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
              HARMAN
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your music, your way. Discover, stream, and organize your favorite tracks 
              from YouTube with a sophisticated interface designed for music lovers.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6"
              onClick={() => window.location.href = '/api/login'}
              data-testid="button-login"
            >
              Get Started
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-6"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate border-card-border">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-lg flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}</div>

        {/* Call to Action */}
        <div className="mt-24 text-center">
          <Card className="max-w-2xl mx-auto bg-primary/5 border-primary/20">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-4">Ready to dive into your music?</h2>
              <p className="text-muted-foreground mb-6">
                Join thousands of music lovers who have already transformed their listening experience.
              </p>
              <Button 
                size="lg"
                onClick={() => window.location.href = '/api/login'}
                data-testid="button-cta-login"
              >
                Start Listening Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}