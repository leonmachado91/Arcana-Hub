"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Flame, Droplet, Wind, Mountain, Plus, Minus } from "lucide-react"
import { DiceAnimation } from "./dice-animation"

interface TestModalProps {
  open: boolean
  onClose: () => void
  isNarrator?: boolean
}

export function TestModal({ open, onClose, isNarrator = false }: TestModalProps) {
  const [step, setStep] = useState<"setup" | "rolling" | "result">("setup")
  const [difficulty, setDifficulty] = useState("10")
  const [element, setElement] = useState("fire")
  const [modifier, setModifier] = useState(0)
  const [result, setResult] = useState<number>(0)
  const [diceResults, setDiceResults] = useState<[number, number]>([0, 0])

  const handleRoll = () => {
    setStep("rolling")
    setTimeout(() => {
      const die1 = Math.floor(Math.random() * 6) + 1
      const die2 = Math.floor(Math.random() * 6) + 1
      const roll = die1 + die2
      setDiceResults([die1, die2])
      setResult(roll)
      setStep("result")
    }, 2000)
  }

  const elementIcons = {
    fire: Flame,
    water: Droplet,
    air: Wind,
    earth: Mountain,
  }

  const ElementIcon = elementIcons[element as keyof typeof elementIcons]
  const finalResult = result + modifier

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-arcana-bg-secondary border-arcana-accent text-arcana-text-primary max-w-[95vw] sm:max-w-md w-full max-h-[90vh] overflow-y-auto">
        {step === "setup" && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-xl sm:text-2xl text-arcana-text-primary">
                Propor Teste de Dificuldade
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="text-arcana-text-secondary text-sm sm:text-base">Jogador Alvo</Label>
                <Select defaultValue="player1">
                  <SelectTrigger className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-arcana-bg-tertiary border-arcana-border">
                    <SelectItem value="player1" className="h-12">
                      Marcus - Dr. Ashford
                    </SelectItem>
                    <SelectItem value="player2" className="h-12">
                      Luna - Irmã Catherine
                    </SelectItem>
                    <SelectItem value="player3" className="h-12">
                      Helena - Madame Ravencroft
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-arcana-text-secondary text-sm sm:text-base">Elemento</Label>
                <Select value={element} onValueChange={setElement}>
                  <SelectTrigger className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-arcana-bg-tertiary border-arcana-border">
                    <SelectItem value="fire" className="h-12">
                      <div className="flex items-center gap-2">
                        <Flame className="h-5 w-5 text-orange-500" />
                        Fogo
                      </div>
                    </SelectItem>
                    <SelectItem value="water" className="h-12">
                      <div className="flex items-center gap-2">
                        <Droplet className="h-5 w-5 text-blue-500" />
                        Água
                      </div>
                    </SelectItem>
                    <SelectItem value="air" className="h-12">
                      <div className="flex items-center gap-2">
                        <Wind className="h-5 w-5 text-gray-400" />
                        Ar
                      </div>
                    </SelectItem>
                    <SelectItem value="earth" className="h-12">
                      <div className="flex items-center gap-2">
                        <Mountain className="h-5 w-5 text-green-600" />
                        Terra
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-arcana-text-secondary text-sm sm:text-base">Dificuldade</Label>
                <Input
                  type="number"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary h-12 text-base"
                />
              </div>

              {isNarrator && (
                <div className="space-y-2">
                  <Label className="text-arcana-text-secondary text-sm sm:text-base">Modificador (Narrador)</Label>
                  <div className="flex items-center gap-3">
                    <Button
                      type="button"
                      size="icon"
                      variant="outline"
                      onClick={() => setModifier(Math.max(modifier - 1, -5))}
                      className="bg-arcana-bg-tertiary border-arcana-border text-arcana-accent hover:bg-arcana-border h-12 w-12"
                    >
                      <Minus className="h-5 w-5" />
                    </Button>
                    <div className="flex-1 text-center">
                      <span
                        className={`text-3xl sm:text-4xl font-bold ${modifier > 0 ? "text-green-500" : modifier < 0 ? "text-red-500" : "text-arcana-text-primary"
                          }`}
                      >
                        {modifier > 0 ? "+" : ""}
                        {modifier}
                      </span>
                    </div>
                    <Button
                      type="button"
                      size="icon"
                      variant="outline"
                      onClick={() => setModifier(Math.min(modifier + 1, 5))}
                      className="bg-arcana-bg-tertiary border-arcana-border text-arcana-accent hover:bg-arcana-border h-12 w-12"
                    >
                      <Plus className="h-5 w-5" />
                    </Button>
                  </div>
                  <p className="text-xs text-arcana-text-secondary text-center">Ajuste baseado nas circunstâncias (-5 a +5)</p>
                </div>
              )}

              <Button
                onClick={handleRoll}
                className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold h-12 sm:h-auto text-base"
              >
                Propor Teste
              </Button>
            </div>
          </>
        )}

        {step === "rolling" && (
          <div className="py-8 sm:py-12 text-center">
            <div className="flex items-center justify-center gap-4 sm:gap-6 mb-4 sm:mb-6">
              <DiceAnimation isRolling={true} />
              <DiceAnimation isRolling={true} />
            </div>
            <p className="text-arcana-text-primary text-base sm:text-lg">Rolando dados...</p>
          </div>
        )}

        {step === "result" && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-xl sm:text-2xl text-arcana-text-primary text-center">
                Resultado do Teste
              </DialogTitle>
            </DialogHeader>

            <div className="py-4 sm:py-6 text-center space-y-4 sm:space-y-6">
              <div className="flex items-center justify-center gap-4 sm:gap-6 mb-4">
                <DiceAnimation isRolling={false} finalValue={diceResults[0]} />
                <DiceAnimation isRolling={false} finalValue={diceResults[1]} />
              </div>

              <div className="flex items-center justify-center gap-3 sm:gap-4">
                <ElementIcon className="h-6 w-6 sm:h-8 sm:w-8 text-arcana-accent" />
                <div className="flex items-center gap-2">
                  <div className="text-4xl sm:text-5xl font-bold text-arcana-text-primary">{result}</div>
                  {modifier !== 0 && (
                    <>
                      <span className="text-xl sm:text-2xl text-arcana-text-secondary">
                        {modifier > 0 ? "+" : ""}
                        {modifier}
                      </span>
                      <span className="text-xl sm:text-2xl text-arcana-text-secondary">=</span>
                      <div className="text-4xl sm:text-5xl font-bold text-arcana-accent">{finalResult}</div>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-arcana-text-secondary text-sm sm:text-base">Dificuldade: {difficulty}</p>
                <p
                  className={`text-xl sm:text-2xl font-semibold ${finalResult >= Number.parseInt(difficulty) ? "text-green-500" : "text-red-500"
                    }`}
                >
                  {finalResult >= Number.parseInt(difficulty) ? "SUCESSO!" : "FALHA!"}
                </p>
              </div>

              <Button
                onClick={() => {
                  setStep("setup")
                  setModifier(0)
                  onClose()
                }}
                className="w-full bg-arcana-bg-tertiary border border-arcana-border text-arcana-text-primary h-12"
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
