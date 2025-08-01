import { Badge } from "@/components/ui/badge"
import { Award, Music, Users } from "lucide-react"
import Image from "next/image"
import artistInfo from "@/informations/artist-info.json"

export function BiographySection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <Image
                src="/placeholder.svg?height=600&width=600"
                alt={`${artistInfo.name} - Foto oficial`}
                width={600}
                height={600}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-2xl">
              <div className="text-center">
                <div className="text-2xl font-bold">10+</div>
                <div className="text-sm">Anos de Carreira</div>
              </div>
            </div>
          </div>

          {/* Right Column - Biography */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="text-lg px-4 py-2">
                Biografia
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold">Conheça {artistInfo.name.split(" ")[0]}</h2>
              <p className="text-lg text-gray-600 leading-relaxed">{artistInfo.bio}</p>
            </div>

            {/* Achievements */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold flex items-center gap-2">
                <Award className="h-6 w-6 text-yellow-500" />
                Conquistas
              </h3>
              <div className="space-y-3">
                {artistInfo.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
                    <span className="text-gray-700">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t">
              <div className="text-center">
                <Music className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <div className="text-2xl font-bold">3</div>
                <div className="text-sm text-gray-600">Álbuns</div>
              </div>
              <div className="text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <div className="text-2xl font-bold">2M+</div>
                <div className="text-sm text-gray-600">Streams</div>
              </div>
              <div className="text-center">
                <Award className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <div className="text-2xl font-bold">15+</div>
                <div className="text-sm text-gray-600">Festivais</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
