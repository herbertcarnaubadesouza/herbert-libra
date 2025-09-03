import { Car, Facebook, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Car className="h-6 w-6" />
              <span className="text-xl font-bold">AutoPrime</span>
            </div>
            <p className="text-primary-foreground/80 mb-4">
              Sua concessionária de confiança há mais de 25 anos, oferecendo os melhores veículos com garantia de
              qualidade.
            </p>
            <div className="flex gap-4">
              <Facebook className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
              <Youtube className="h-5 w-5 hover:text-accent cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Navegação</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#inicio" className="hover:text-accent transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#veiculos" className="hover:text-accent transition-colors">
                  Veículos
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-accent transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-accent transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-accent transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>Venda de Veículos</li>
              <li>Financiamento</li>
              <li>Avaliação</li>
              <li>Documentação</li>
              <li>Garantia Estendida</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contato</h3>
            <div className="space-y-2 text-primary-foreground/80">
              <p>(11) 9999-9999</p>
              <p>contato@autoprime.com.br</p>
              <p>
                Rua das Concessionárias, 123
                <br />
                Centro - São Paulo, SP
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2024 AutoPrime. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
