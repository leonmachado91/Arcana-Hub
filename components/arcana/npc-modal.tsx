"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Dice6, Swords } from "lucide-react"

interface NPCModalProps {
  open: boolean
  onClose: () => void
}

export function NPCModal({ open, onClose }: NPCModalProps) {
  const [selectedNPC, setSelectedNPC] = useState<string | null>(null)
  const [action, setAction] = useState<"view" | "roll-test" | "roll-combat">("view")
  const [rolling, setRolling] = useState(false)
  const [result, setResult] = useState(0)

  const npcs = [
    {
      id: "1",
      name: "Espírito Vingativo",
      description: "Fantasma de um antigo servo",
      elements: { fire: 2, water: 0, air: 3, earth: 1 },
      states: ["Furioso"],
    },
    {
      id: "2",
      name: "Mordomo Corrupto",
      description: "Servo ainda vivo, mas corrompido",
      elements: { fire: 1, water: 2, air: 1, earth: 3 },
      states: [],
    },
  ]

  const handleRoll = (type: "test" | "combat") => {
    setRolling(true)
    setTimeout(() => {
      const roll = Math.floor(Math.random() * 6) + 1 + Math.floor(Math.random() * 6) + 1
      setResult(roll)
      setRolling(false)
    }, 1500)
  }

  const currentNPC = npcs.find((n) => n.id === selectedNPC)

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-arcana-bg-secondary border-arcana-accent text-arcana-text-primary max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-arcana-text-primary flex items-center gap-2">
            <Users className="h-6 w-6 text-arcana-accent" />
            Gerenciar NPCs
          </DialogTitle>
        </DialogHeader>

        {action === "view" && (
          <div className="space-y-4 py-4">
            <div className="space-y-3">
              {npcs.map((npc) => (
                <Card
                  key={npc.id}
                  className={`bg-arcana-bg-tertiary p-4 border cursor-pointer transition-colors ${selectedNPC === npc.id ? "border-arcana-accent" : "border-arcana-border hover:border-arcana-text-muted"
                    }`}
                  onClick={() => setSelectedNPC(npc.id)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-arcana-text-primary text-lg">{npc.name}</h3>
                      <p className="text-arcana-text-secondary text-sm">{npc.description}</p>
                    </div>
                    {npc.states.length > 0 && (
                      <Badge variant="outline" className="border-yellow-500 text-yellow-500">
                        {npc.states[0]}
                      </Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-4 gap-2 mt-3">
                    <div className="bg-arcana-bg-secondary p-2 rounded text-center">
                      <p className="text-xs text-orange-500">Fogo</p>
                      <p className="text-lg font-bold text-arcana-text-primary">{npc.elements.fire}</p>
                    </div>
                    <div className="bg-arcana-bg-secondary p-2 rounded text-center">
                      <p className="text-xs text-blue-500">Água</p>
                      <p className="text-lg font-bold text-arcana-text-primary">{npc.elements.water}</p>
                    </div>
                    <div className="bg-arcana-bg-secondary p-2 rounded text-center">
                      <p className="text-xs text-gray-400">Ar</p>
                      <p className="text-lg font-bold text-arcana-text-primary">{npc.elements.air}</p>
                    </div>
                    <div className="bg-arcana-bg-secondary p-2 rounded text-center">
                      <p className="text-xs text-green-600">Terra</p>
                      <p className="text-lg font-bold text-arcana-text-primary">{npc.elements.earth}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {selectedNPC && currentNPC && (
              <div className="grid grid-cols-2 gap-3 mt-6">
                <Button
                  onClick={() => setAction("roll-test")}
                  className="bg-arcana-bg-tertiary border border-arcana-border hover:border-arcana-accent text-arcana-text-primary"
                  variant="outline"
                >
                  <Dice6 className="h-4 w-4 mr-2" />
                  Rolar Teste
                </Button>
                <Button
                  onClick={() => setAction("roll-combat")}
                  className="bg-arcana-bg-tertiary border border-arcana-border hover:border-arcana-accent text-arcana-text-primary"
                  variant="outline"
                >
                  <Swords className="h-4 w-4 mr-2" />
                  Rolar Combate
                </Button>
              </div>
            )}

            <Button
              onClick={onClose}
              className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold"
            >
              Fechar
            </Button>
          </div>
        )}

        {(action === "roll-test" || action === "roll-combat") && currentNPC && (
          <div className="space-y-4 py-4">
            <Card className="bg-arcana-bg-tertiary p-4 border border-arcana-border">
              <h3 className="font-semibold text-arcana-text-primary mb-1">{currentNPC.name}</h3>
              <p className="text-arcana-text-secondary text-sm">{currentNPC.description}</p>
            </Card>

            {!rolling && result === 0 && (
              <>
                <div className="space-y-2">
                  <Label className="text-arcana-text-secondary">Elemento</Label>
                  <Select defaultValue="fire">
                    <SelectTrigger className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-arcana-bg-tertiary border-arcana-border">
                      <SelectItem value="fire">Fogo ({currentNPC.elements.fire})</SelectItem>
                      <SelectItem value="water">Água ({currentNPC.elements.water})</SelectItem>
                      <SelectItem value="air">Ar ({currentNPC.elements.air})</SelectItem>
                      <SelectItem value="earth">Terra ({currentNPC.elements.earth})</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={() => handleRoll(action === "roll-test" ? "test" : "combat")}
                  className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold"
                >
                  <Dice6 className="h-5 w-5 mr-2" />
                  Rolar Dados
                </Button>
              </>
            )}

            {rolling && (
              <div className="py-12 text-center">
                <Dice6 className="h-16 w-16 text-arcana-accent mx-auto mb-4 animate-spin" />
                <p className="text-arcana-text-primary text-lg">Rolando para {currentNPC.name}...</p>
              </div>
            )}

            {!rolling && result > 0 && (
              <>
                <Card className="bg-linear-to-br from-arcana-accent/20 to-transparent border-arcana-accent p-6 text-center">
                  <p className="text-5xl font-bold text-arcana-accent mb-2">{result}</p>
                  <p className="text-arcana-text-secondary">Resultado do {action === "roll-test" ? "Teste" : "Combate"}</p>
                </Card>

                <Button
                  onClick={() => {
                    setAction("view")
                    setResult(0)
                  }}
                  className="w-full bg-arcana-bg-tertiary border border-arcana-border text-arcana-text-primary"
                  variant="outline"
                >
                  Voltar
                </Button>
              </>
            )}

            {result === 0 && !rolling && (
              <Button
                onClick={() => setAction("view")}
                variant="outline"
                className="w-full bg-arcana-bg-tertiary border border-arcana-border text-arcana-text-primary"
              >
                Cancelar
              </Button>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
