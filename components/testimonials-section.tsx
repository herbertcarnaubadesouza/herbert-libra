import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Maria Silva",
    role: "Cliente desde 2019",
    content:
      "Excelente atendimento! Comprei meu carro aqui e foi a melhor experiência que já tive em uma concessionária. Recomendo de olhos fechados!",
    rating: 5,
  },
  {
    name: "João Santos",
    role: "Cliente desde 2020",
    content:
      "Profissionais muito honestos e transparentes. Me ajudaram a encontrar exatamente o que eu precisava dentro do meu orçamento.",
    rating: 5,
  },
  {
    name: "Ana Costa",
    role: "Cliente desde 2021",
    content:
      "Atendimento familiar e acolhedor. Senti total confiança durante todo o processo de compra. Voltarei sempre!",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">O Que Nossos Clientes Dizem</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A satisfação dos nossos clientes é nossa maior conquista
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative">
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-accent mb-4 opacity-50" />

                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>

                <p className="text-card-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>

                <div>
                  <div className="font-semibold text-card-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
