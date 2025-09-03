import { Button } from "@/components/ui/button"
import { Car, Phone } from "lucide-react"

export function Header() {
  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Car className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-foreground">AutoPrime</h1>
              <p className="text-sm text-muted-foreground">Concessionária de Confiança</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#inicio" className="text-foreground hover:text-primary transition-colors">
              Início
            </a>
            <a href="#veiculos" className="text-foreground hover:text-primary transition-colors">
              Veículos
            </a>
            <a href="#sobre" className="text-foreground hover:text-primary transition-colors">
              Sobre Nós
            </a>
            <a href="#depoimentos" className="text-foreground hover:text-primary transition-colors">
              Depoimentos
            </a>
            <a href="#contato" className="text-foreground hover:text-primary transition-colors">
              Contato
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>(11) 9999-9999</span>
            </div>
            <Button>Fale Conosco</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
