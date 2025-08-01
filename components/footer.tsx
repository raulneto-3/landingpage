import { Badge } from "@/components/ui/badge"
import { Instagram, Music, Youtube, Video, Facebook, Heart } from "lucide-react"
import artistInfo from "@/informations/artist-info.json"
import socialData from "@/informations/social-links.json"

const iconMap = {
  instagram: Instagram,
  music: Music,
  youtube: Youtube,
  video: Video,
  facebook: Facebook,
}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Artist Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">{artistInfo.name}</h3>
            <p className="text-gray-400 mb-6 max-w-md">{artistInfo.tagline}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {artistInfo.genres.map((genre) => (
                <Badge key={genre} variant="secondary" className="bg-gray-800 text-gray-300">
                  {genre}
                </Badge>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#biografia" className="hover:text-white transition-colors">
                  Biografia
                </a>
              </li>
              <li>
                <a href="#shows" className="hover:text-white transition-colors">
                  Shows
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-white transition-colors">
                  Galeria
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Redes Sociais</h4>
            <div className="flex flex-wrap gap-3">
              {socialData.platforms.map((platform, index) => {
                const IconComponent = iconMap[platform.icon as keyof typeof iconMap]
                return (
                  <a
                    key={index}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all duration-300"
                  >
                    <IconComponent className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} {artistInfo.name}. Todos os direitos reservados.
          </p>
          <p className="text-gray-400 text-sm flex items-center gap-1">
            Feito com <Heart className="h-4 w-4 text-red-500" /> para os fãs
          </p>
        </div>
      </div>
    </footer>
  )
}
