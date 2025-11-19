"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lock, Flame, Droplet, Wind, Mountain, Camera } from "lucide-react"
import type { Screen } from "@/app/page"

interface CharacterCreationProps {
  onNavigate: (screen: Screen) => void
}

const ADVANTAGES = [
  { id: 1, name: "Força Bruta", element: "fire", icon: Flame },
  { id: 2, name: "Intuição Aguçada", element: "water", icon: Droplet },
  { id: 3, name: "Velocidade", element: "air", icon: Wind },
  { id: 4, name: "Resistência", element: "earth", icon: Mountain },
  { id: 5, name: "Carisma", element: "fire", icon: Flame },
  { id: 6, name: "Empatia", element: "water", icon: Droplet },
]

const DISADVANTAGES = [
  { id: 1, name: "Arrogante" },
  { id: 2, name: "Impulsivo" },
  { id: 3, name: "Medroso" },
  { id: 4, name: "Pessimista" },
]

export function CharacterCreation({ onNavigate }: CharacterCreationProps) {
  const [step, setStep] = useState(1)
  const [character, setCharacter] = useState({
    name: "",
    age: "",
    description: "",
    personalityTraits: [] as string[],
    background: "",
    objective: "",
    advantages: [] as number[],
    disadvantages: [] as number[],
  })

  const [newTrait, setNewTrait] = useState("")

  const elementPoints = {
    fire: 1 + ADVANTAGES.filter((a) => character.advantages.includes(a.id) && a.element === "fire").length,
    water: 1 + ADVANTAGES.filter((a) => character.advantages.includes(a.id) && a.element === "water").length,
    air: 1 + ADVANTAGES.filter((a) => character.advantages.includes(a.id) && a.element === "air").length,
    earth: 1 + ADVANTAGES.filter((a) => character.advantages.includes(a.id) && a.element === "earth").length,
  }

  const availablePoints = character.disadvantages.length - character.advantages.length

  return (
    <div className="min-h-screen px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1.5 sm:h-2 w-10 sm:w-12 rounded-full transition-all ${s <= step ? "bg-[#FFA500]" : "bg-[#333333]"}`}
            />
          ))}
        </div>

        {/* Step 1: Secret Reveal */}
        {step === 1 && (
          <div>
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FDF6E3] mb-3">Seu Segredo</h2>
            </div>

            <Card className="bg-gradient-to-br from-[#FFA500]/10 to-transparent border-[#FFA500] p-6 sm:p-8 mb-6">
              <Lock className="h-8 w-8 sm:h-10 sm:w-10 text-[#FFA500] mx-auto mb-4" />
              <p className="text-[#FDF6E3] text-base sm:text-lg text-center leading-relaxed">
                "Você é o último descendente da família que construiu a mansão. Um antigo pacto demoníaco ainda vincula
                seu sangue ao local."
              </p>
            </Card>

            <Button
              onClick={() => setStep(2)}
              className="w-full bg-gradient-to-r from-[#FFA500] to-[#E69500] hover:from-[#E69500] hover:to-[#CC8400] text-black font-semibold h-12 sm:h-auto text-base"
            >
              Criar Personagem
            </Button>
          </div>
        )}

        {/* Step 2: Basic Info */}
        {step === 2 && (
          <div>
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FDF6E3] mb-3">Informações Básicas</h2>
            </div>

            <Card className="bg-[#1A1A1A] border-[#333333] p-4 sm:p-6 space-y-5 sm:space-y-6">
              <div className="flex flex-col items-center gap-3 sm:gap-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#252525] border-2 border-[#FFA500] flex items-center justify-center">
                  <Camera className="w-7 h-7 sm:w-8 sm:h-8 text-[#666666]" />
                </div>
                <Button variant="outline" size="sm" className="bg-transparent border-[#333333] text-[#FFA500] h-10">
                  Adicionar Foto
                </Button>
              </div>

              <div className="space-y-2">
                <Label className="text-[#C4B5A0] text-sm sm:text-base">Nome do Personagem</Label>
                <Input
                  value={character.name}
                  onChange={(e) => setCharacter({ ...character, name: e.target.value })}
                  className="bg-[#252525] border-[#333333] text-[#FDF6E3] h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[#C4B5A0] text-sm sm:text-base">Idade</Label>
                <Input
                  type="number"
                  value={character.age}
                  onChange={(e) => setCharacter({ ...character, age: e.target.value })}
                  className="bg-[#252525] border-[#333333] text-[#FDF6E3] h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[#C4B5A0] text-sm sm:text-base">Descrição Física</Label>
                <Textarea
                  value={character.description}
                  onChange={(e) => setCharacter({ ...character, description: e.target.value })}
                  className="bg-[#252525] border-[#333333] text-[#FDF6E3] min-h-[100px] text-base"
                />
              </div>

              <Button
                onClick={() => setStep(3)}
                className="w-full bg-gradient-to-r from-[#FFA500] to-[#E69500] text-black font-semibold h-12 text-base"
              >
                Continuar
              </Button>
            </Card>
          </div>
        )}

        {/* Step 3: Background & Objective */}
        {step === 3 && (
          <div>
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FDF6E3] mb-3">História e Objetivo</h2>
            </div>

            <Card className="bg-[#1A1A1A] border-[#333333] p-4 sm:p-6 space-y-5 sm:space-y-6">
              {/* Personality Traits */}
              <div className="space-y-2">
                <Label className="text-[#C4B5A0] text-sm sm:text-base">Traços de Personalidade</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newTrait}
                    onChange={(e) => setNewTrait(e.target.value)}
                    placeholder="Ex: Corajoso, Cauteloso..."
                    className="bg-[#252525] border-[#333333] text-[#FDF6E3] h-12 text-base"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && newTrait.trim()) {
                        setCharacter({
                          ...character,
                          personalityTraits: [...character.personalityTraits, newTrait.trim()],
                        })
                        setNewTrait("")
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={() => {
                      if (newTrait.trim()) {
                        setCharacter({
                          ...character,
                          personalityTraits: [...character.personalityTraits, newTrait.trim()],
                        })
                        setNewTrait("")
                      }
                    }}
                    className="bg-[#333333] hover:bg-[#FFA500] text-[#FDF6E3] h-12 px-4 flex-shrink-0"
                  >
                    +
                  </Button>
                </div>
                {character.personalityTraits.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {character.personalityTraits.map((trait, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className="border-[#FFA500] text-[#FFA500] bg-[#FFA500]/10 px-3 py-1.5 text-sm"
                      >
                        {trait}
                        <button
                          onClick={() =>
                            setCharacter({
                              ...character,
                              personalityTraits: character.personalityTraits.filter((_, idx) => idx !== i),
                            })
                          }
                          className="ml-2 hover:text-red-500 text-base"
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-[#C4B5A0] text-sm sm:text-base">Background</Label>
                <Textarea
                  value={character.background}
                  onChange={(e) => setCharacter({ ...character, background: e.target.value })}
                  placeholder="Conte a história do seu personagem..."
                  className="bg-[#252525] border-[#333333] text-[#FDF6E3] min-h-[100px] text-base"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[#C4B5A0] text-sm sm:text-base">Objetivo Principal</Label>
                <Textarea
                  value={character.objective}
                  onChange={(e) => setCharacter({ ...character, objective: e.target.value })}
                  placeholder="O que seu personagem busca alcançar?"
                  className="bg-[#252525] border-[#333333] text-[#FDF6E3] min-h-[100px] text-base"
                />
              </div>

              <Button
                onClick={() => setStep(4)}
                className="w-full bg-gradient-to-r from-[#FFA500] to-[#E69500] text-black font-semibold h-12 text-base"
              >
                Continuar
              </Button>
            </Card>
          </div>
        )}

        {/* Step 4: Advantages & Disadvantages */}
        {step === 4 && (
          <div>
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FDF6E3] mb-3">
                Vantagens e Desvantagens
              </h2>
              <p className="text-[#C4B5A0] text-sm sm:text-base">Pontos disponíveis: {availablePoints}</p>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {/* Disadvantages */}
              <Card className="bg-[#1A1A1A] border-[#333333] p-4 sm:p-6">
                <h3 className="font-serif text-lg sm:text-xl text-[#FDF6E3] mb-4">Desvantagens</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DISADVANTAGES.map((dis) => (
                    <Button
                      key={dis.id}
                      variant="outline"
                      onClick={() => {
                        if (character.disadvantages.includes(dis.id)) {
                          setCharacter({
                            ...character,
                            disadvantages: character.disadvantages.filter((d) => d !== dis.id),
                          })
                        } else {
                          setCharacter({
                            ...character,
                            disadvantages: [...character.disadvantages, dis.id],
                          })
                        }
                      }}
                      className={`h-12 text-sm ${
                        character.disadvantages.includes(dis.id)
                          ? "bg-red-500/20 border-red-500 text-red-400"
                          : "bg-[#252525] border-[#333333] text-[#C4B5A0]"
                      }`}
                    >
                      {dis.name}
                    </Button>
                  ))}
                </div>
              </Card>

              {/* Advantages */}
              <Card className="bg-[#1A1A1A] border-[#333333] p-4 sm:p-6">
                <h3 className="font-serif text-lg sm:text-xl text-[#FDF6E3] mb-4">Vantagens</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ADVANTAGES.map((adv) => {
                    const Icon = adv.icon
                    const canSelect = availablePoints > 0 || character.advantages.includes(adv.id)
                    return (
                      <Button
                        key={adv.id}
                        variant="outline"
                        disabled={!canSelect}
                        onClick={() => {
                          if (character.advantages.includes(adv.id)) {
                            setCharacter({
                              ...character,
                              advantages: character.advantages.filter((a) => a !== adv.id),
                            })
                          } else if (canSelect) {
                            setCharacter({
                              ...character,
                              advantages: [...character.advantages, adv.id],
                            })
                          }
                        }}
                        className={`h-12 text-sm ${
                          character.advantages.includes(adv.id)
                            ? "bg-[#FFA500]/20 border-[#FFA500] text-[#FFA500]"
                            : "bg-[#252525] border-[#333333] text-[#C4B5A0]"
                        }`}
                      >
                        <Icon className="h-4 w-4 mr-2" />
                        {adv.name}
                      </Button>
                    )
                  })}
                </div>
              </Card>

              {/* Element Points */}
              <Card className="bg-[#1A1A1A] border-[#FFA500] p-4 sm:p-6">
                <h3 className="font-serif text-lg sm:text-xl text-[#FDF6E3] mb-4">Pontos de Elementos</h3>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <div className="flex items-center gap-2 p-3 bg-[#252525] rounded">
                    <Flame className="h-5 w-5 text-orange-500 flex-shrink-0" />
                    <span className="text-[#C4B5A0] text-sm truncate">Fogo:</span>
                    <Badge variant="outline" className="border-orange-500 text-orange-500 ml-auto">
                      {elementPoints.fire}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-[#252525] rounded">
                    <Droplet className="h-5 w-5 text-blue-500 flex-shrink-0" />
                    <span className="text-[#C4B5A0] text-sm truncate">Água:</span>
                    <Badge variant="outline" className="border-blue-500 text-blue-500 ml-auto">
                      {elementPoints.water}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-[#252525] rounded">
                    <Wind className="h-5 w-5 text-gray-400 flex-shrink-0" />
                    <span className="text-[#C4B5A0] text-sm truncate">Ar:</span>
                    <Badge variant="outline" className="border-gray-400 text-gray-400 ml-auto">
                      {elementPoints.air}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-[#252525] rounded">
                    <Mountain className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-[#C4B5A0] text-sm truncate">Terra:</span>
                    <Badge variant="outline" className="border-green-600 text-green-600 ml-auto">
                      {elementPoints.earth}
                    </Badge>
                  </div>
                </div>
              </Card>

              <Button
                onClick={() => onNavigate("game-room")}
                className="w-full bg-gradient-to-r from-[#FFA500] to-[#E69500] text-black font-semibold h-12 sm:h-14 sm:py-6 text-base"
              >
                Finalizar Criação
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
