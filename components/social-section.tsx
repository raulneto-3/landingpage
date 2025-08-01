import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Instagram, Music, Youtube, Video, Facebook, ExternalLink } from "lucide-react"
import socialData from "@/informations/social-links.json"

const iconMap = {
  instagram: Instagram,
  music: Music,
  youtube: Youtube,
  video: Video,
  facebook: Facebook,
}

export function SocialSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="text-lg px-4 py-2 mb-4">
            Redes Sociais
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Conecte-se</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Acompanhe as novidades e bastidores nas redes sociais
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {socialData.platforms.map((platform, index) => {
            const IconComponent = iconMap[platform.icon as keyof typeof iconMap]

            return (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="mb-4">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{platform.name}</h3>
                  <p className="text-gray-600 mb-4">{platform.followers} seguidores</p>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:to-pink-500 group-hover:text-white group-hover:border-transparent transition-all duration-300 bg-transparent"
                    asChild
                  >
                    <a href={platform.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Seguir
                    </a>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Não perca nenhuma novidade!</h3>
            <p className="mb-6">Seja o primeiro a saber sobre novos lançamentos, shows e conteúdos exclusivos.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <Instagram className="h-4 w-4 mr-2" />
                Seguir no Instagram
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-purple-500 bg-transparent"
              >
                <Music className="h-4 w-4 mr-2" />
                Ouvir no Spotify
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
