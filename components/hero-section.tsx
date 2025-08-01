import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Calendar, MapPin } from "lucide-react"
import Image from "next/image"
import artistInfo from "@/informations/artist-info.json"
import upcomingWorks from "@/informations/upcoming-works.json"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/placeholder.svg?height=1080&width=1920"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Artist Info */}
          <div className="text-white space-y-6">
            <div className="space-y-2">
              <Badge variant="secondary" className="text-sm">
                {artistInfo.type}
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">{artistInfo.name}</h1>
              <p className="text-xl md:text-2xl text-gray-300 font-light">{artistInfo.tagline}</p>
            </div>

            <div className="flex items-center gap-4 text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{artistInfo.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{artistInfo.yearsActive}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {artistInfo.genres.map((genre) => (
                <Badge key={genre} variant="outline" className="text-white border-white/30">
                  {genre}
                </Badge>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              <Button size="lg" className="bg-white text-black hover:bg-gray-200">
                <Play className="h-4 w-4 mr-2" />
                Ouvir Agora
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-black bg-transparent"
              >
                Ver Shows
              </Button>
            </div>
          </div>

          {/* Right Column - Featured Work */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <div className="space-y-6">
              <div className="space-y-2">
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                  {upcomingWorks.featured.status}
                </Badge>
                <h2 className="text-3xl font-bold text-white">{upcomingWorks.featured.title}</h2>
                <p className="text-gray-300">{upcomingWorks.featured.description}</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Lançamento:</span>
                  <span className="text-white font-medium">
                    {new Date(upcomingWorks.featured.releaseDate).toLocaleDateString("pt-BR")}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Tipo:</span>
                  <span className="text-white font-medium">{upcomingWorks.featured.type}</span>
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                Pré-venda
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
