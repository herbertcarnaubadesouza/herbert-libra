import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="relative bg-gradient-to-br from-primary/5 to-accent/5 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-accent">
              <Star className="h-5 w-5 fill-current" />
              <span className="text-sm font-medium">Mais de 25 anos de experiência</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Encontre o <span className="text-primary">veículo perfeito</span> para você
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              Na AutoPrime, oferecemos uma seleção cuidadosa de veículos seminovos e novos, com garantia de qualidade e
              o melhor atendimento da região.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group">
                Ver Nossos Veículos
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Agendar Visita
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Veículos Vendidos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">98%</div>
                <div className="text-sm text-muted-foreground">Clientes Satisfeitos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">25+</div>
                <div className="text-sm text-muted-foreground">Anos de Experiência</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img src="/luxury-car-showroom.png" alt="Showroom da AutoPrime" className="rounded-lg shadow-2xl" />
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-lg shadow-lg border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Star className="h-6 w-6 text-primary fill-current" />
                </div>
                <div>
                  <div className="font-semibold text-card-foreground">Avaliação 5 estrelas</div>
                  <div className="text-sm text-muted-foreground">Google Reviews</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
