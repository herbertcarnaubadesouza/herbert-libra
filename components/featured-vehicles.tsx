import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Fuel, Gauge } from "lucide-react"

const vehicles = [
  {
    id: 1,
    name: "Honda Civic 2022",
    price: "R$ 89.900",
    year: "2022",
    fuel: "Flex",
    km: "25.000 km",
    image: "/placeholder-rxxz9.png",
    badge: "Seminovo",
  },
  {
    id: 2,
    name: "Toyota Corolla 2023",
    price: "R$ 95.500",
    year: "2023",
    fuel: "Híbrido",
    km: "15.000 km",
    image: "/placeholder-nydxa.png",
    badge: "Destaque",
  },
  {
    id: 3,
    name: "Volkswagen Jetta 2021",
    price: "R$ 78.900",
    year: "2021",
    fuel: "Flex",
    km: "35.000 km",
    image: "/placeholder-kp6h3.png",
    badge: "Oportunidade",
  },
]

export function FeaturedVehicles() {
  return (
    <section id="veiculos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Veículos em Destaque</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Confira nossa seleção especial de veículos com as melhores condições e preços do mercado
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <Card key={vehicle.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={vehicle.image || "/placeholder.svg"}
                  alt={vehicle.name}
                  className="w-full h-48 object-cover"
                />
                <Badge className="absolute top-3 left-3" variant="secondary">
                  {vehicle.badge}
                </Badge>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-card-foreground mb-2">{vehicle.name}</h3>
                <div className="text-2xl font-bold text-primary mb-4">{vehicle.price}</div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{vehicle.year}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Fuel className="h-4 w-4" />
                    <span>{vehicle.fuel}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Gauge className="h-4 w-4" />
                    <span>{vehicle.km}</span>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0">
                <Button className="w-full">Ver Detalhes</Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Ver Todos os Veículos
          </Button>
        </div>
      </div>
    </section>
  )
}
