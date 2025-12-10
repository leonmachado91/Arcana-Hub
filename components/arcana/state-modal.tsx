"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, Clock, Dice6, TrendingUp, TrendingDown } from "lucide-react"
import { Card } from "@/components/ui/card"

interface StateModalProps {
  open: boolean
  onClose: () => void
  playerStates?: Array<{
    name: string
    state: string
    intensity: "light" | "moderate" | "severe"
    turns: number
  }>
}

type StateData = {
  name: string
  state: string
  intensity: "light" | "moderate" | "severe"
  turns: number
}

export function StateModal({ open, onClose, playerStates = [] }: StateModalProps) {
  const [step, setStep] = useState<"view" | "test-progression" | "test-result">("view")
  const [selectedState, setSelectedState] = useState<StateData | null>(null)
  const [testRoll, setTestRoll] = useState(0)

  const mockStates = [
    { name: "Helena", state: "Ferida", intensity: "moderate" as const, turns: 7 },
    { name: "Luna", state: "Amedrontada", intensity: "light" as const, turns: 2 },
    { name: "Você", state: "Intrigado", intensity: "light" as const, turns: 1 },
  ]

  const intensityConfig = {
    light: {
      label: "Leve",
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/30",
      description: "Penalidade -1. Remove após 3 turnos.",
    },
    moderate: {
      label: "Moderado",
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      border: "border-orange-500/30",
      description: "Penalidade -2. Teste a cada 3 turnos.",
    },
    severe: {
      label: "Grave",
      color: "text-red-500",
      bg: "bg-red-500/10",
      border: "border-red-500/30",
      description: "Penalidade -3. Teste a cada 3 turnos.",
    },
  }

  const handleTestProgression = (state: StateData) => {
    setSelectedState(state)
    setStep("test-progression")

    setTimeout(() => {
      const roll = Math.floor(Math.random() * 6) + 1 + Math.floor(Math.random() * 6) + 1
      setTestRoll(roll)
      setStep("test-result")
    }, 1500)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-arcana-bg-secondary border-arcana-accent text-arcana-text-primary max-w-2xl">
        {step === "view" && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-arcana-text-primary flex items-center gap-2">
                <AlertCircle className="h-6 w-6 text-arcana-accent" />
                Gerenciar Estados
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 py-4">
              {mockStates.map((state, idx) => {
                const config = intensityConfig[state.intensity]
                const needsTest = state.intensity !== "light" && state.turns % 3 === 0 && state.turns > 0

                return (
                  <Card key={idx} className={`bg-arcana-bg-tertiary p-4 border ${config.border}`}>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-arcana-text-primary mb-1">{state.name}</h3>
                        <div className="flex items-center gap-2">
                          <Badge className={`${config.bg} ${config.color} border ${config.border}`}>
                            {state.state}
                          </Badge>
                          <Badge variant="outline" className="text-xs border-arcana-text-muted text-arcana-text-secondary">
                            {config.label}
                          </Badge>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-1 text-arcana-text-secondary text-sm">
                          <Clock className="h-4 w-4" />
                          <span>
                            {state.turns} turno{state.turns !== 1 ? "s" : ""}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs text-arcana-text-secondary">{config.description}</p>

                      {state.intensity === "light" && (
                        <div className="bg-arcana-bg-secondary p-2 rounded border border-arcana-border">
                          <p className="text-xs text-yellow-500">
                            Remove automaticamente em {3 - (state.turns % 3)} turno
                            {3 - (state.turns % 3) !== 1 ? "s" : ""}
                          </p>
                        </div>
                      )}

                      {needsTest && (
                        <div className="bg-arcana-accent/10 p-3 rounded border border-arcana-accent/30">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-semibold text-arcana-accent mb-1">
                                Teste de Progressão Necessário
                              </p>
                              <p className="text-xs text-arcana-text-secondary">
                                3 turnos completados. Teste para recuperação ou agravamento.
                              </p>
                            </div>
                            <Button
                              size="sm"
                              onClick={() => handleTestProgression(state)}
                              className="bg-arcana-accent text-black hover:bg-arcana-accent-hover"
                            >
                              <Dice6 className="h-4 w-4 mr-1" />
                              Testar
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                )
              })}

              <div className="bg-arcana-bg-tertiary p-4 rounded-lg border border-arcana-border mt-4">
                <h4 className="font-semibold text-arcana-text-primary mb-2 text-sm">Legenda de Intensidades</h4>
                <div className="space-y-2">
                  {Object.entries(intensityConfig).map(([key, config]) => (
                    <div key={key} className="flex items-center gap-2 text-xs">
                      <Badge className={`${config.bg} ${config.color} border ${config.border}`}>{config.label}</Badge>
                      <span className="text-arcana-text-secondary">{config.description}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                onClick={onClose}
                className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold"
              >
                Fechar
              </Button>
            </div>
          </>
        )}

        {step === "test-progression" && (
          <div className="py-12 text-center">
            <Dice6 className="h-16 w-16 text-arcana-accent mx-auto mb-4 animate-spin" />
            <p className="text-arcana-text-primary text-lg mb-2">Testando Progressão...</p>
            <p className="text-arcana-text-secondary text-sm">
              {selectedState?.name} - {selectedState?.state}
            </p>
          </div>
        )}

        {step === "test-result" && selectedState && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-arcana-text-primary text-center">Resultado do Teste</DialogTitle>
            </DialogHeader>

            <div className="py-6 space-y-6">
              <div className="text-center">
                <Badge
                  className={`${intensityConfig[selectedState.intensity].bg} ${intensityConfig[selectedState.intensity].color} border ${intensityConfig[selectedState.intensity].border} mb-2`}
                >
                  {selectedState.state} - {intensityConfig[selectedState.intensity].label}
                </Badge>
                <p className="text-arcana-text-secondary text-sm">{selectedState.name}</p>
              </div>

              <div className="bg-arcana-bg-tertiary p-6 rounded-lg text-center">
                <p className="text-5xl font-bold text-arcana-accent mb-2">{testRoll}</p>
                <p className="text-arcana-text-secondary text-sm">Rolagem: 2d6</p>
              </div>

              <div className="space-y-3">
                {testRoll >= 10 ? (
                  <Card className="bg-green-500/10 border-green-500/30 p-4">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="h-8 w-8 text-green-500" />
                      <div className="flex-1">
                        <p className="font-semibold text-green-500 mb-1">Recuperação!</p>
                        <p className="text-sm text-arcana-text-secondary">
                          {selectedState.intensity === "moderate"
                            ? "O estado melhora para Leve"
                            : "O estado é removido"}
                        </p>
                      </div>
                    </div>
                  </Card>
                ) : testRoll <= 6 ? (
                  <Card className="bg-red-500/10 border-red-500/30 p-4">
                    <div className="flex items-center gap-3">
                      <TrendingDown className="h-8 w-8 text-red-500" />
                      <div className="flex-1">
                        <p className="font-semibold text-red-500 mb-1">Agravamento!</p>
                        <p className="text-sm text-arcana-text-secondary">
                          {selectedState.intensity === "moderate"
                            ? "O estado piora para Grave"
                            : "O estado permanece Grave"}
                        </p>
                      </div>
                    </div>
                  </Card>
                ) : (
                  <Card className="bg-yellow-500/10 border-yellow-500/30 p-4">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="h-8 w-8 text-yellow-500" />
                      <div className="flex-1">
                        <p className="font-semibold text-yellow-500 mb-1">Sem Mudança</p>
                        <p className="text-sm text-arcana-text-secondary">
                          O estado permanece {intensityConfig[selectedState.intensity].label}
                        </p>
                      </div>
                    </div>
                  </Card>
                )}

                <div className="bg-arcana-bg-tertiary p-3 rounded text-xs text-arcana-text-secondary space-y-1">
                  <p className="font-semibold text-arcana-text-primary">Interpretação:</p>
                  <p>• 10+: Estado melhora em uma intensidade</p>
                  <p>• 7-9: Estado permanece inalterado</p>
                  <p>• 6-: Estado piora em uma intensidade</p>
                </div>
              </div>

              <Button
                onClick={() => {
                  setStep("view")
                  setSelectedState(null)
                  setTestRoll(0)
                }}
                className="w-full bg-arcana-bg-tertiary border border-arcana-border text-arcana-text-primary"
                variant="outline"
              >
                Voltar
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
