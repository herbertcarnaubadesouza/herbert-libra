import { Card, CardContent } from "@/components/ui/card"
import { Award, Shield, Users, Heart } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Experiência Comprovada",
    description: "Mais de 25 anos no mercado automotivo, sempre priorizando a satisfação do cliente.",
  },
  {
    icon: Shield,
    title: "Garantia de Qualidade",
    description: "Todos os nossos veículos passam por rigorosa inspeção antes da venda.",
  },
  {
    icon: Users,
    title: "Atendimento Personalizado",
    description: "Nossa equipe especializada está pronta para encontrar o veículo ideal para você.",
  },
  {
    icon: Heart,
    title: "Negócio Familiar",
    description: "Uma empresa familiar que trata cada cliente como parte da nossa família.",
  },
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Sobre a AutoPrime</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Fundada em 1998, a AutoPrime nasceu do sonho de uma família apaixonada por automóveis. Ao longo dos anos,
              construímos nossa reputação baseada na confiança, transparência e no compromisso de oferecer sempre os
              melhores veículos do mercado.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Hoje, somos referência na região, com centenas de clientes satisfeitos que confiam em nosso trabalho e
              recomendam nossos serviços para amigos e familiares.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <Card key={index} className="border-none shadow-none bg-muted/50">
                  <CardContent className="p-4">
                    <feature.icon className="h-8 w-8 text-primary mb-3" />
                    <h3 className="font-semibold text-card-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="/family-business-car-dealership-owners-standing-pro.jpg"
              alt="Família proprietária da AutoPrime"
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-bold">25+</div>
                <div className="text-sm opacity-90">Anos de Tradição</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
