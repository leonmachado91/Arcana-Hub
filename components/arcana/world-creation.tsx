"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Sparkles, Lock, Eye, Zap } from "lucide-react"
import type { Screen } from "@/lib/types"

interface WorldCreationProps {
  onNavigate: (screen: Screen) => void
}

export function WorldCreation({ onNavigate }: WorldCreationProps) {
  const [step, setStep] = useState(1)
  const [worldParams, setWorldParams] = useState({
    genre: "",
    adjective: "",
    location: "",
    era: "",
  })
  const [declaration, setDeclaration] = useState("")
  const [declarations, setDeclarations] = useState([
    { author: "Helena", text: "No porão da mansão existe uma biblioteca secreta com grimórios proibidos." },
  ])
  const [secret, setSecret] = useState("")
  const [revealed, setRevealed] = useState(false)
  const [showingReveal, setShowingReveal] = useState(false)

  const handleNextStep = () => {
    if (step === 1 && !revealed) {
      setShowingReveal(true)
      setTimeout(() => {
        setRevealed(true)
      }, 2000)
    } else if (step < 3) {
      setStep(step + 1)
    } else {
      onNavigate("character-creation")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
      <div className="w-full max-w-2xl">
        {/* Progress indicator */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 sm:h-2 w-12 sm:w-16 rounded-full transition-all ${s <= step ? "bg-arcana-accent" : "bg-arcana-border"
                }`}
            />
          ))}
        </div>

        {/* Step 1: World Parameters */}
        {step === 1 && (
          <div>
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-arcana-text-primary mb-3">Parâmetros do Mundo</h2>
              <p className="text-arcana-text-secondary text-sm sm:text-base">
                Cada jogador define um aspecto. As escolhas são reveladas simultaneamente.
              </p>
            </div>

            {showingReveal && !revealed && (
              <Card className="bg-linear-to-br from-arcana-bg-primary to-arcana-bg-secondary border-arcana-accent p-8 sm:p-12 text-center animate-pulse">
                <Zap className="h-12 w-12 sm:h-16 sm:w-16 text-arcana-accent mx-auto mb-4 animate-bounce" />
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-arcana-text-primary mb-2">Revelando...</h3>
                <p className="text-arcana-text-secondary text-sm sm:text-base">As escolhas estão sendo combinadas</p>
              </Card>
            )}

            {!revealed && !showingReveal && (
              <Card className="bg-arcana-bg-secondary border-arcana-border p-4 sm:p-6">
                <div className="space-y-5 sm:space-y-6">
                  <div className="space-y-2">
                    <Label className="text-arcana-text-secondary flex items-center gap-2 text-sm sm:text-base">
                      <Lock className="h-4 w-4 text-arcana-accent" />
                      Sua Tarefa: Escolha o Gênero
                    </Label>
                    <Input
                      value={worldParams.genre}
                      onChange={(e) => setWorldParams({ ...worldParams, genre: e.target.value })}
                      placeholder="Ex: Fantasia Sombria..."
                      className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary h-12 text-base"
                    />
                    <p className="text-xs text-arcana-text-secondary">Ficará oculta até todos confirmarem</p>
                  </div>

                  <div className="space-y-2 sm:space-y-3 text-sm">
                    <div className="flex items-center justify-between p-3 bg-arcana-bg-tertiary rounded">
                      <span className="text-arcana-text-secondary text-xs sm:text-sm">Aguardando Helena...</span>
                      <Lock className="h-4 w-4 text-arcana-text-muted" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-arcana-bg-tertiary rounded">
                      <span className="text-arcana-text-secondary text-xs sm:text-sm">Aguardando Marcus...</span>
                      <Lock className="h-4 w-4 text-arcana-text-muted" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-arcana-bg-tertiary rounded">
                      <span className="text-arcana-text-secondary text-xs sm:text-sm">Aguardando Luna...</span>
                      <Lock className="h-4 w-4 text-arcana-text-muted" />
                    </div>
                  </div>

                  <Button
                    onClick={handleNextStep}
                    disabled={!worldParams.genre}
                    className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold h-12 text-base"
                  >
                    Confirmar Escolha
                  </Button>
                </div>
              </Card>
            )}

            {revealed && (
              <Card className="bg-linear-to-br from-arcana-accent/20 to-arcana-accent-hover/10 border-arcana-accent p-6 sm:p-8 animate-in fade-in zoom-in duration-700">
                <div className="text-center mb-6">
                  <div className="relative mb-4">
                    <Sparkles className="h-12 w-12 sm:h-16 sm:w-16 text-arcana-accent mx-auto animate-pulse" />
                    <div className="absolute inset-0 blur-xl bg-arcana-accent/30 rounded-full" />
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-arcana-text-primary mb-2 animate-in slide-in-from-bottom duration-500">
                    A Grande Revelação
                  </h3>
                  <p className="text-arcana-text-secondary text-sm sm:text-base">As escolhas se fundem</p>
                </div>

                <div className="space-y-2 sm:space-y-3 mb-6">
                  <div className="p-4 sm:p-5 bg-arcana-bg-secondary rounded-lg border-2 border-arcana-accent/50 animate-in slide-in-from-left duration-500 delay-100">
                    <span className="text-arcana-accent text-xs font-semibold uppercase tracking-wider">Gênero</span>
                    <p className="text-arcana-text-primary font-serif font-bold text-xl sm:text-2xl">Fantasia Sombria</p>
                  </div>
                  <div className="p-4 sm:p-5 bg-arcana-bg-secondary rounded-lg border-2 border-arcana-accent/50 animate-in slide-in-from-left duration-500 delay-200">
                    <span className="text-arcana-accent text-xs font-semibold uppercase tracking-wider">Adjetivo</span>
                    <p className="text-arcana-text-primary font-serif font-bold text-xl sm:text-2xl">Decadente</p>
                  </div>
                  <div className="p-4 sm:p-5 bg-arcana-bg-secondary rounded-lg border-2 border-arcana-accent/50 animate-in slide-in-from-left duration-500 delay-300">
                    <span className="text-arcana-accent text-xs font-semibold uppercase tracking-wider">Local</span>
                    <p className="text-arcana-text-primary font-serif font-bold text-xl sm:text-2xl">Mansão Abandonada</p>
                  </div>
                  <div className="p-4 sm:p-5 bg-arcana-bg-secondary rounded-lg border-2 border-arcana-accent/50 animate-in slide-in-from-left duration-500 delay-[400ms]">
                    <span className="text-arcana-accent text-xs font-semibold uppercase tracking-wider">Época</span>
                    <p className="text-arcana-text-primary font-serif font-bold text-xl sm:text-2xl">Era Vitoriana</p>
                  </div>
                </div>

                <div className="p-3 sm:p-4 bg-arcana-bg-tertiary rounded-lg border border-arcana-accent/30 mb-6">
                  <p className="text-arcana-text-primary text-center text-sm sm:text-lg italic leading-relaxed">
                    Uma <span className="text-arcana-accent font-semibold">Fantasia Sombria</span> em uma{" "}
                    <span className="text-arcana-accent font-semibold">Mansão Abandonada Decadente</span> durante a{" "}
                    <span className="text-arcana-accent font-semibold">Era Vitoriana</span>
                  </p>
                </div>

                <Button
                  onClick={handleNextStep}
                  className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold text-base h-12 sm:h-auto sm:text-lg sm:py-6"
                >
                  <Sparkles className="h-5 w-5 mr-2" />
                  Continuar
                </Button>
              </Card>
            )}
          </div>
        )}

        {/* Step 2: Declarations */}
        {step === 2 && (
          <div>
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-arcana-text-primary mb-3">
                Declarações sobre o Mundo
              </h2>
              <p className="text-arcana-text-secondary text-sm sm:text-base">Contribua com um fato ou detalhe</p>
            </div>

            <Card className="bg-arcana-bg-secondary border-arcana-border p-4 sm:p-6 space-y-5 sm:space-y-6">
              <div className="space-y-2">
                <Label className="text-arcana-text-secondary text-sm sm:text-base">Sua Declaração</Label>
                <Textarea
                  value={declaration}
                  onChange={(e) => setDeclaration(e.target.value)}
                  placeholder="Ex: A mansão é assombrada..."
                  className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary min-h-[100px] text-base"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="h-4 w-4 text-arcana-accent" />
                  <span className="text-arcana-text-secondary text-xs sm:text-sm">
                    Declarações Confirmadas ({declarations.length})
                  </span>
                </div>
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {declarations.map((decl, i) => (
                    <div key={i} className="p-3 bg-arcana-bg-tertiary rounded border border-arcana-border">
                      <p className="text-arcana-text-primary text-sm leading-relaxed">{decl.text}</p>
                      <span className="text-arcana-text-secondary text-xs">— {decl.author}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => {
                  if (declaration) {
                    setDeclarations([...declarations, { author: "Você", text: declaration }])
                    setDeclaration("")
                    handleNextStep()
                  }
                }}
                disabled={!declaration}
                className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold h-12 text-base"
              >
                Confirmar Declaração
              </Button>
            </Card>
          </div>
        )}

        {/* Step 3: Secrets */}
        {step === 3 && (
          <div>
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-arcana-text-primary mb-3">Segredos do Mundo</h2>
              <p className="text-arcana-text-secondary text-sm sm:text-base">
                Escreva um segredo que será atribuído a outro personagem
              </p>
            </div>

            <Card className="bg-arcana-bg-secondary border-arcana-accent p-4 sm:p-6 space-y-5 sm:space-y-6">
              <div className="flex items-center gap-3 p-3 sm:p-4 bg-arcana-bg-tertiary rounded-lg border border-arcana-accent/30">
                <Lock className="h-5 w-5 text-arcana-accent shrink-0" />
                <p className="text-arcana-text-secondary text-xs sm:text-sm">
                  Este segredo será designado aleatoriamente a outro jogador
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-arcana-text-secondary text-sm sm:text-base">Seu Segredo</Label>
                <Textarea
                  value={secret}
                  onChange={(e) => setSecret(e.target.value)}
                  placeholder="Ex: Você é descendente direto do dono original..."
                  className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary min-h-[120px] text-base"
                />
              </div>

              <Button
                onClick={handleNextStep}
                disabled={!secret}
                className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold h-12 text-base"
              >
                Submeter Segredo
              </Button>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
