"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, Award, Flame, Droplet, Wind, Mountain } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ProgressModalProps {
  open: boolean
  onClose: () => void
  onProgressAdded?: (player: string, amount: number) => void
}

export function ProgressModal({ open, onClose, onProgressAdded }: ProgressModalProps) {
  const [step, setStep] = useState<"select-difficulty" | "select-player" | "distribute-points" | "complete">(
    "select-difficulty",
  )
  const [difficulty, setDifficulty] = useState<"problematic" | "dangerous" | "formidable">("problematic")
  const [selectedPlayer, setSelectedPlayer] = useState("")
  const [progressAmount, setProgressAmount] = useState(1)
  const [currentProgress, setCurrentProgress] = useState(6)
  const [elementPoints, setElementPoints] = useState({ fire: 0, water: 0, air: 0, earth: 0 })
  const [showLevelUp, setShowLevelUp] = useState(false)

  const difficultyConfig = {
    problematic: { points: 1, label: "Problemático", color: "text-yellow-500" },
    dangerous: { points: 2, label: "Perigoso", color: "text-orange-500" },
    formidable: { points: 4, label: "Formidável", color: "text-red-500" },
  }

  const handleSelectDifficulty = (diff: "problematic" | "dangerous" | "formidable") => {
    setDifficulty(diff)
    setProgressAmount(difficultyConfig[diff].points)
    setStep("select-player")
  }

  const handleSelectPlayer = (player: string) => {
    setSelectedPlayer(player)
    const newProgress = currentProgress + progressAmount

    // Check for level up milestones
    if (newProgress >= 10 && currentProgress < 10) {
      setShowLevelUp(true)
      setStep("distribute-points")
    } else if (newProgress >= 20 && currentProgress < 20) {
      setShowLevelUp(true)
      setStep("distribute-points")
    } else if (newProgress >= 30 && currentProgress < 30) {
      setShowLevelUp(true)
      setStep("distribute-points")
    } else if (newProgress >= 40) {
      setShowLevelUp(true)
      setStep("distribute-points")
    } else {
      setCurrentProgress(newProgress)
      setStep("complete")
    }
  }

  const handleDistributePoint = (element: "fire" | "water" | "air" | "earth") => {
    const totalPoints = Object.values(elementPoints).reduce((a, b) => a + b, 0)
    if (totalPoints < 2) {
      setElementPoints({ ...elementPoints, [element]: elementPoints[element] + 1 })
    }
  }

  const handleConfirmDistribution = () => {
    setCurrentProgress(currentProgress + progressAmount)
    setStep("complete")
  }

  const totalDistributed = Object.values(elementPoints).reduce((a, b) => a + b, 0)

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-arcana-bg-secondary border-arcana-accent text-arcana-text-primary max-w-md">
        {step === "select-difficulty" && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-arcana-text-primary flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-arcana-accent" />
                Adicionar Progresso
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <p className="text-arcana-text-secondary text-sm">
                Selecione o nível de dificuldade da tarefa completada para determinar quanto progresso será ganho:
              </p>

              <div className="space-y-3">
                <Button
                  onClick={() => handleSelectDifficulty("problematic")}
                  className="w-full h-auto py-4 bg-arcana-bg-tertiary border border-yellow-500/30 hover:border-yellow-500 text-arcana-text-primary flex items-center justify-between"
                  variant="outline"
                >
                  <div className="text-left">
                    <p className="font-semibold text-yellow-500">Problemático</p>
                    <p className="text-xs text-arcana-text-secondary">Desafio menor</p>
                  </div>
                  <Badge className="bg-yellow-500 text-black">+1 traço</Badge>
                </Button>

                <Button
                  onClick={() => handleSelectDifficulty("dangerous")}
                  className="w-full h-auto py-4 bg-arcana-bg-tertiary border border-orange-500/30 hover:border-orange-500 text-arcana-text-primary flex items-center justify-between"
                  variant="outline"
                >
                  <div className="text-left">
                    <p className="font-semibold text-orange-500">Perigoso</p>
                    <p className="text-xs text-arcana-text-secondary">Desafio moderado</p>
                  </div>
                  <Badge className="bg-orange-500 text-black">+2 traços</Badge>
                </Button>

                <Button
                  onClick={() => handleSelectDifficulty("formidable")}
                  className="w-full h-auto py-4 bg-arcana-bg-tertiary border border-red-500/30 hover:border-red-500 text-arcana-text-primary flex items-center justify-between"
                  variant="outline"
                >
                  <div className="text-left">
                    <p className="font-semibold text-red-500">Formidável</p>
                    <p className="text-xs text-arcana-text-secondary">Desafio épico</p>
                  </div>
                  <Badge className="bg-red-500 text-black">+4 traços</Badge>
                </Button>
              </div>
            </div>
          </>
        )}

        {step === "select-player" && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-arcana-text-primary">
                Progresso: {difficultyConfig[difficulty].label}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="bg-arcana-bg-tertiary p-4 rounded-lg border border-arcana-border">
                <p className="text-arcana-text-secondary text-sm mb-2">Progresso a adicionar:</p>
                <p className={`text-3xl font-bold ${difficultyConfig[difficulty].color}`}>
                  +{progressAmount} traço{progressAmount > 1 ? "s" : ""}
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-arcana-text-secondary">Selecione o jogador:</Label>
                <Select value={selectedPlayer} onValueChange={handleSelectPlayer}>
                  <SelectTrigger className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary">
                    <SelectValue placeholder="Escolher jogador..." />
                  </SelectTrigger>
                  <SelectContent className="bg-arcana-bg-tertiary border-arcana-border">
                    <SelectItem value="player1">Marcus - Dr. Ashford</SelectItem>
                    <SelectItem value="player2">Luna - Irmã Catherine</SelectItem>
                    <SelectItem value="player3">Helena - Madame Ravencroft</SelectItem>
                    <SelectItem value="you">Você - Lord Blackwood</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </>
        )}

        {step === "distribute-points" && showLevelUp && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-arcana-text-primary flex items-center gap-2">
                <Award className="h-6 w-6 text-arcana-accent" />
                Subiu de Nível!
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="text-center p-4 bg-linear-to-br from-arcana-accent/20 to-transparent border border-arcana-accent rounded-lg">
                <p className="text-arcana-accent font-semibold mb-1">Parabéns!</p>
                <p className="text-arcana-text-primary text-sm">Você alcançou um marco de progresso</p>
              </div>

              <div className="space-y-2">
                <Label className="text-arcana-text-secondary">Distribua 2 pontos entre os elementos:</Label>

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => handleDistributePoint("fire")}
                    disabled={totalDistributed >= 2}
                    className="h-auto py-3 bg-arcana-bg-tertiary border border-orange-500/30 hover:border-orange-500 text-arcana-text-primary"
                    variant="outline"
                  >
                    <Flame className="h-5 w-5 text-orange-500 mr-2" />
                    <div className="text-left flex-1">
                      <p className="text-sm">Fogo</p>
                      <p className="text-xs text-arcana-text-secondary">+{elementPoints.fire}</p>
                    </div>
                  </Button>

                  <Button
                    onClick={() => handleDistributePoint("water")}
                    disabled={totalDistributed >= 2}
                    className="h-auto py-3 bg-arcana-bg-tertiary border border-blue-500/30 hover:border-blue-500 text-arcana-text-primary"
                    variant="outline"
                  >
                    <Droplet className="h-5 w-5 text-blue-500 mr-2" />
                    <div className="text-left flex-1">
                      <p className="text-sm">Água</p>
                      <p className="text-xs text-arcana-text-secondary">+{elementPoints.water}</p>
                    </div>
                  </Button>

                  <Button
                    onClick={() => handleDistributePoint("air")}
                    disabled={totalDistributed >= 2}
                    className="h-auto py-3 bg-arcana-bg-tertiary border border-gray-400/30 hover:border-gray-400 text-arcana-text-primary"
                    variant="outline"
                  >
                    <Wind className="h-5 w-5 text-gray-400 mr-2" />
                    <div className="text-left flex-1">
                      <p className="text-sm">Ar</p>
                      <p className="text-xs text-arcana-text-secondary">+{elementPoints.air}</p>
                    </div>
                  </Button>

                  <Button
                    onClick={() => handleDistributePoint("earth")}
                    disabled={totalDistributed >= 2}
                    className="h-auto py-3 bg-arcana-bg-tertiary border border-green-600/30 hover:border-green-600 text-arcana-text-primary"
                    variant="outline"
                  >
                    <Mountain className="h-5 w-5 text-green-600 mr-2" />
                    <div className="text-left flex-1">
                      <p className="text-sm">Terra</p>
                      <p className="text-xs text-arcana-text-secondary">+{elementPoints.earth}</p>
                    </div>
                  </Button>
                </div>

                <p className="text-center text-sm text-arcana-text-secondary mt-2">Pontos restantes: {2 - totalDistributed}</p>
              </div>

              <Button
                onClick={handleConfirmDistribution}
                disabled={totalDistributed < 2}
                className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold"
              >
                Confirmar Distribuição
              </Button>
            </div>
          </>
        )}

        {step === "complete" && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-arcana-text-primary text-center">
                Progresso Adicionado!
              </DialogTitle>
            </DialogHeader>

            <div className="py-6 text-center space-y-4">
              <div className="bg-linear-to-br from-arcana-accent/20 to-transparent border border-arcana-accent rounded-lg p-6">
                <TrendingUp className="h-12 w-12 text-arcana-accent mx-auto mb-3" />
                <p className={`text-4xl font-bold mb-2 ${difficultyConfig[difficulty].color}`}>+{progressAmount}</p>
                <p className="text-arcana-text-secondary text-sm">{selectedPlayer} ganhou progresso</p>
              </div>

              {showLevelUp && (
                <div className="bg-arcana-bg-tertiary p-4 rounded-lg">
                  <Award className="h-8 w-8 text-arcana-accent mx-auto mb-2" />
                  <p className="text-arcana-accent font-semibold">Marco alcançado!</p>
                  <p className="text-arcana-text-secondary text-sm">Pontos de elemento distribuídos</p>
                </div>
              )}

              <Button
                onClick={() => {
                  setStep("select-difficulty")
                  setSelectedPlayer("")
                  setElementPoints({ fire: 0, water: 0, air: 0, earth: 0 })
                  setShowLevelUp(false)
                  onClose()
                }}
                className="w-full bg-arcana-bg-tertiary border border-arcana-border text-arcana-text-primary"
                variant="outline"
              >
                Fechar
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
