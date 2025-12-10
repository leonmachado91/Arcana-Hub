"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Swords, Dice6, Flame, Mountain, Plus, Minus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DiceAnimation } from "./dice-animation"

interface CombatModalProps {
  open: boolean
  onClose: () => void
  isNarrator?: boolean
}

export function CombatModal({ open, onClose, isNarrator = false }: CombatModalProps) {
  const [step, setStep] = useState<
    "setup" | "attack-roll" | "defense-roll" | "result" | "severity-roll" | "select-state"
  >("setup")
  const [attackRoll, setAttackRoll] = useState(0)
  const [defenseRoll, setDefenseRoll] = useState(0)
  const [attackModifier, setAttackModifier] = useState(0)
  const [defenseModifier, setDefenseModifier] = useState(0)
  const [severityDice, setSeverityDice] = useState<[number, number]>([0, 0])
  const [selectedState, setSelectedState] = useState("")
  const [attackDiceValues, setAttackDiceValues] = useState<[number, number]>([0, 0])
  const [defenseDiceValues, setDefenseDiceValues] = useState<[number, number]>([0, 0])

  const handleAttackRoll = () => {
    setStep("attack-roll")
    setTimeout(() => {
      const die1 = Math.floor(Math.random() * 6) + 1
      const die2 = Math.floor(Math.random() * 6) + 1
      const roll = die1 + die2
      setAttackDiceValues([die1, die2])
      setAttackRoll(roll)
      setStep("defense-roll")
    }, 2000)
  }

  const handleDefenseRoll = () => {
    setTimeout(() => {
      const die1 = Math.floor(Math.random() * 6) + 1
      const die2 = Math.floor(Math.random() * 6) + 1
      const roll = die1 + die2
      setDefenseDiceValues([die1, die2])
      setDefenseRoll(roll)
      setStep("result")
    }, 2000)
  }

  const handleSeverityRoll = () => {
    setStep("severity-roll")
    setTimeout(() => {
      const die1 = Math.floor(Math.random() * 6) + 1
      const die2 = Math.floor(Math.random() * 6) + 1
      setSeverityDice([die1, die2])
      setStep("select-state")
    }, 2000)
  }

  const finalAttack = attackRoll + attackModifier
  const finalDefense = defenseRoll + defenseModifier
  const attackSuccessful = finalAttack > finalDefense

  const getSeverityIntensity = () => {
    const [die1, die2] = severityDice

    if (die1 === 6 && die2 === 6) return { level: "none", label: "Nenhum Dano", color: "text-green-500" }
    if (die1 === 1 && die2 === 1) return { level: "severe", label: "Grave", color: "text-red-500" }
    if (die1 === die2) return { level: "moderate", label: "Moderado", color: "text-orange-500" }
    return { level: "light", label: "Leve", color: "text-yellow-500" }
  }

  const severityInfo = getSeverityIntensity()

  const availableStates = [
    "Ferido",
    "Amedrontado",
    "Confuso",
    "Enfraquecido",
    "Atordoado",
    "Queimado",
    "Congelado",
    "Envenenado",
  ]

  const handleStateSelection = () => {
    setStep("setup")
    setSeverityDice([0, 0])
    setSelectedState("")
    setAttackRoll(0)
    setDefenseRoll(0)
    setAttackModifier(0)
    setDefenseModifier(0)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-arcana-bg-secondary border-arcana-accent text-arcana-text-primary max-w-md">
        {step === "setup" && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-arcana-text-primary flex items-center gap-2">
                <Swords className="h-6 w-6 text-arcana-accent" />
                Iniciar Combate
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="text-arcana-text-secondary">Atacante</Label>
                <Select defaultValue="you">
                  <SelectTrigger className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-arcana-bg-tertiary border-arcana-border">
                    <SelectItem value="you">Você - Lord Blackwood</SelectItem>
                    <SelectItem value="player1">Marcus - Dr. Ashford</SelectItem>
                    <SelectItem value="player2">Luna - Irmã Catherine</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {isNarrator && (
                <div className="space-y-2">
                  <Label className="text-arcana-text-secondary">Modificador de Ataque</Label>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="icon"
                      variant="outline"
                      onClick={() => setAttackModifier(Math.max(attackModifier - 1, -5))}
                      className="bg-arcana-bg-tertiary border-arcana-border text-arcana-accent hover:bg-arcana-border"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <div className="flex-1 text-center">
                      <span
                        className={`text-xl font-bold ${attackModifier > 0 ? "text-green-500" : attackModifier < 0 ? "text-red-500" : "text-arcana-text-primary"
                          }`}
                      >
                        {attackModifier > 0 ? "+" : ""}
                        {attackModifier}
                      </span>
                    </div>
                    <Button
                      type="button"
                      size="icon"
                      variant="outline"
                      onClick={() => setAttackModifier(Math.min(attackModifier + 1, 5))}
                      className="bg-arcana-bg-tertiary border-arcana-border text-arcana-accent hover:bg-arcana-border"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label className="text-arcana-text-secondary">Defensor</Label>
                <Select defaultValue="npc">
                  <SelectTrigger className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-arcana-bg-tertiary border-arcana-border">
                    <SelectItem value="npc">Espírito Vingativo</SelectItem>
                    <SelectItem value="player1">Marcus - Dr. Ashford</SelectItem>
                    <SelectItem value="player2">Luna - Irmã Catherine</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {isNarrator && (
                <div className="space-y-2">
                  <Label className="text-arcana-text-secondary">Modificador de Defesa</Label>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="icon"
                      variant="outline"
                      onClick={() => setDefenseModifier(Math.max(defenseModifier - 1, -5))}
                      className="bg-arcana-bg-tertiary border-arcana-border text-arcana-accent hover:bg-arcana-border"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <div className="flex-1 text-center">
                      <span
                        className={`text-xl font-bold ${defenseModifier > 0
                          ? "text-green-500"
                          : defenseModifier < 0
                            ? "text-red-500"
                            : "text-arcana-text-primary"
                          }`}
                      >
                        {defenseModifier > 0 ? "+" : ""}
                        {defenseModifier}
                      </span>
                    </div>
                    <Button
                      type="button"
                      size="icon"
                      variant="outline"
                      onClick={() => setDefenseModifier(Math.min(defenseModifier + 1, 5))}
                      className="bg-arcana-bg-tertiary border-arcana-border text-arcana-accent hover:bg-arcana-border"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              <Button
                onClick={handleAttackRoll}
                className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold"
              >
                Rolar Ataque (Fogo)
              </Button>
            </div>
          </>
        )}

        {step === "attack-roll" && (
          <div className="py-12 text-center">
            <div className="flex items-center justify-center gap-6 mb-6">
              <DiceAnimation isRolling={true} />
              <DiceAnimation isRolling={true} />
            </div>
            <Flame className="h-8 w-8 text-orange-500 mx-auto mb-2" />
            <p className="text-arcana-text-primary text-lg">Rolando ataque...</p>
          </div>
        )}

        {step === "defense-roll" && (
          <div className="space-y-6 py-6">
            <div className="text-center">
              <Flame className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <p className="text-arcana-text-secondary mb-3">Ataque</p>
              <div className="flex items-center justify-center gap-4 mb-3">
                <DiceAnimation isRolling={false} finalValue={attackDiceValues[0]} className="scale-75" />
                <DiceAnimation isRolling={false} finalValue={attackDiceValues[1]} className="scale-75" />
              </div>
              <div className="flex items-center justify-center gap-2">
                <p className="text-4xl font-bold text-orange-500">{attackRoll}</p>
                {attackModifier !== 0 && (
                  <>
                    <span className="text-xl text-arcana-text-secondary">
                      {attackModifier > 0 ? "+" : ""}
                      {attackModifier}
                    </span>
                    <span className="text-xl text-arcana-text-secondary">=</span>
                    <span className="text-3xl font-bold text-arcana-accent">{finalAttack}</span>
                  </>
                )}
              </div>
            </div>

            <div className="text-center">
              {defenseRoll === 0 ? (
                <>
                  <div className="flex items-center justify-center gap-6 mb-4">
                    <DiceAnimation isRolling={true} />
                    <DiceAnimation isRolling={true} />
                  </div>
                  <Mountain className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-arcana-text-primary text-lg">Rolando defesa...</p>
                  {setTimeout(handleDefenseRoll, 100) && null}
                </>
              ) : null}
            </div>
          </div>
        )}

        {step === "result" && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-arcana-text-primary text-center">Resultado do Combate</DialogTitle>
            </DialogHeader>

            <div className="py-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-arcana-bg-tertiary rounded-lg">
                  <Flame className="h-6 w-6 text-orange-500 mx-auto mb-2" />
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <DiceAnimation isRolling={false} finalValue={attackDiceValues[0]} className="scale-50" />
                    <DiceAnimation isRolling={false} finalValue={attackDiceValues[1]} className="scale-50" />
                  </div>
                  <p className="text-arcana-text-secondary text-sm mb-1">Ataque</p>
                  {attackModifier !== 0 ? (
                    <div className="space-y-1">
                      <p className="text-xl text-arcana-text-primary">
                        {attackRoll} {attackModifier > 0 ? "+" : ""}
                        {attackModifier}
                      </p>
                      <p className="text-3xl font-bold text-orange-500">{finalAttack}</p>
                    </div>
                  ) : (
                    <p className="text-3xl font-bold text-orange-500">{attackRoll}</p>
                  )}
                </div>

                <div className="text-center p-4 bg-arcana-bg-tertiary rounded-lg">
                  <Mountain className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <DiceAnimation isRolling={false} finalValue={defenseDiceValues[0]} className="scale-50" />
                    <DiceAnimation isRolling={false} finalValue={defenseDiceValues[1]} className="scale-50" />
                  </div>
                  <p className="text-arcana-text-secondary text-sm mb-1">Defesa</p>
                  {defenseModifier !== 0 ? (
                    <div className="space-y-1">
                      <p className="text-xl text-arcana-text-primary">
                        {defenseRoll} {defenseModifier > 0 ? "+" : ""}
                        {defenseModifier}
                      </p>
                      <p className="text-3xl font-bold text-green-600">{finalDefense}</p>
                    </div>
                  ) : (
                    <p className="text-3xl font-bold text-green-600">{defenseRoll}</p>
                  )}
                </div>
              </div>

              <div className="text-center p-6 bg-linear-to-br from-arcana-accent/20 to-transparent border border-arcana-accent rounded-lg">
                <p
                  className={`text-2xl font-bold mb-2 ${attackSuccessful
                    ? "text-green-500"
                    : finalDefense > finalAttack
                      ? "text-red-500"
                      : "text-yellow-500"
                    }`}
                >
                  {attackSuccessful
                    ? "ATAQUE BEM-SUCEDIDO!"
                    : finalDefense > finalAttack
                      ? "DEFESA BEM-SUCEDIDA!"
                      : "EMPATE!"}
                </p>
                {attackSuccessful && <p className="text-sm text-arcana-text-secondary">O atacante pode causar uma condição</p>}
              </div>

              {attackSuccessful ? (
                <Button
                  onClick={handleSeverityRoll}
                  className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold"
                >
                  <Dice6 className="h-5 w-5 mr-2" />
                  Rolar Gravidade da Condição
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    setStep("setup")
                    setAttackRoll(0)
                    setDefenseRoll(0)
                    setAttackModifier(0)
                    setDefenseModifier(0)
                    onClose()
                  }}
                  className="w-full bg-arcana-bg-tertiary border border-arcana-border text-arcana-text-primary"
                  variant="outline"
                >
                  Fechar
                </Button>
              )}
            </div>
          </>
        )}

        {step === "severity-roll" && (
          <div className="py-12 text-center">
            <div className="flex items-center justify-center gap-6 mb-6">
              <DiceAnimation isRolling={true} />
              <DiceAnimation isRolling={true} />
            </div>
            <p className="text-arcana-text-primary text-lg mb-2">Rolando Gravidade...</p>
            <p className="text-arcana-text-secondary text-sm">2d6 para determinar a intensidade</p>
          </div>
        )}

        {step === "select-state" && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-arcana-text-primary text-center">Selecionar Estado</DialogTitle>
            </DialogHeader>

            <div className="py-6 space-y-6">
              <Card className="bg-arcana-bg-tertiary p-6 border border-arcana-border">
                <div className="text-center mb-4">
                  <p className="text-arcana-text-secondary text-sm mb-3">Gravidade Rolada:</p>
                  <div className="flex items-center justify-center gap-4 mb-3">
                    <DiceAnimation isRolling={false} finalValue={severityDice[0]} />
                    <DiceAnimation isRolling={false} finalValue={severityDice[1]} />
                  </div>
                  <Badge className={`${severityInfo.color} text-lg px-4 py-1`}>{severityInfo.label}</Badge>
                </div>

                <div className="bg-arcana-bg-secondary p-3 rounded text-xs text-arcana-text-secondary space-y-1">
                  <p className="font-semibold text-arcana-text-primary mb-2">Interpretação:</p>
                  <p>• 6,6: Nenhum dano</p>
                  <p>• Dados diferentes: Leve (-1)</p>
                  <p>• Dados iguais: Moderado (-2)</p>
                  <p>• 1,1: Grave (-3)</p>
                </div>
              </Card>

              {severityInfo.level !== "none" && (
                <>
                  <div className="space-y-2">
                    <Label className="text-arcana-text-secondary">Selecione o estado a aplicar ({severityInfo.label}):</Label>
                    <Select value={selectedState} onValueChange={setSelectedState}>
                      <SelectTrigger className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary">
                        <SelectValue placeholder="Escolher estado..." />
                      </SelectTrigger>
                      <SelectContent className="bg-arcana-bg-tertiary border-arcana-border">
                        {availableStates.map((state) => (
                          <SelectItem key={state} value={state}>
                            {state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    onClick={handleStateSelection}
                    disabled={!selectedState}
                    className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold"
                  >
                    Aplicar Estado
                  </Button>
                </>
              )}

              {severityInfo.level === "none" && (
                <Button
                  onClick={handleStateSelection}
                  className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold"
                >
                  Continuar (Sem Dano)
                </Button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
