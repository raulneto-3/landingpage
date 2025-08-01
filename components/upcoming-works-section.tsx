import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Ticket } from "lucide-react"
import upcomingWorks from "@/informations/upcoming-works.json"

export function UpcomingWorksSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Próximos Trabalhos</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Fique por dentro dos próximos lançamentos e apresentações
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingWorks.events.map((event, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant={event.status === "Ingressos disponíveis" ? "default" : "secondary"}>
                    {event.status}
                  </Badge>
                  <Calendar className="h-5 w-5 text-gray-500" />
                </div>
                <CardTitle className="text-xl">{event.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(event.date).toLocaleDateString("pt-BR")}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{event.venue}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{event.city}</span>
                  </div>
                </div>
                <Button className="w-full" variant={event.status === "Ingressos disponíveis" ? "default" : "outline"}>
                  <Ticket className="h-4 w-4 mr-2" />
                  {event.status === "Ingressos disponíveis" ? "Comprar Ingressos" : "Notificar-me"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
