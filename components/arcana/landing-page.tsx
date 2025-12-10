"use client"

import { Button } from "@/components/ui/button"
import type { Screen } from "@/lib/types"

interface LandingPageProps {
  onNavigate: (screen: Screen) => void
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-linear-to-br from-amber-950/20 via-arcana-bg-primary to-blue-950/10" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <h1 className="font-serif text-6xl md:text-7xl font-bold text-arcana-text-primary mb-6 tracking-wide">ARCANA</h1>

        <p className="text-arcana-text-secondary text-lg md:text-xl mb-12 leading-relaxed">
          Onde o destino é tirado nas cartas e cada escolha molda a sua saga.
        </p>

        <div className="flex flex-col gap-4 max-w-sm mx-auto">
          <Button
            onClick={() => onNavigate("profile-setup")}
            className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold py-6 text-lg shadow-lg shadow-amber-900/50"
          >
            Iniciar Nova Campanha
          </Button>

          <Button
            onClick={() => onNavigate("main-menu")}
            variant="outline"
            className="w-full bg-arcana-bg-secondary border-arcana-border hover:bg-arcana-bg-tertiary text-arcana-text-primary py-6 text-lg"
          >
            Campanhas Salvas
          </Button>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 border border-amber-900/20 rotate-45 opacity-30" />
      <div className="absolute bottom-10 right-10 w-40 h-40 border border-amber-900/20 rotate-12 opacity-20" />
    </div>
  )
}
