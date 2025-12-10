"use client"

import { useState } from "react"
import type { Screen } from "@/lib/types/ui.types"
import { SecretReveal } from "./character-creation/SecretReveal"
import { BasicInfoForm } from "./character-creation/BasicInfoForm"
import { BackgroundForm } from "./character-creation/BackgroundForm"
import { AdvantagesForm } from "./character-creation/AdvantagesForm"
import { Flame, Droplet, Wind, Mountain } from "lucide-react"

interface CharacterCreationProps {
  onNavigate: (screen: Screen) => void
}

const ADVANTAGES = [
  { id: 1, name: "Força Bruta", element: "fire" as const, icon: Flame },
  { id: 2, name: "Intuição Aguçada", element: "water" as const, icon: Droplet },
  { id: 3, name: "Velocidade", element: "air" as const, icon: Wind },
  { id: 4, name: "Resistência", element: "earth" as const, icon: Mountain },
  { id: 5, name: "Carisma", element: "fire" as const, icon: Flame },
  { id: 6, name: "Empatia", element: "water" as const, icon: Droplet },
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
    imageUrl: "",
    personalityTraits: [] as string[],
    background: "",
    objective: "",
    advantages: [] as number[], // IDs
    disadvantages: [] as number[], // IDs
  })

  // Derived state
  const elementPoints = {
    fire: 1 + ADVANTAGES.filter((a) => character.advantages.includes(a.id) && a.element === "fire").length,
    water: 1 + ADVANTAGES.filter((a) => character.advantages.includes(a.id) && a.element === "water").length,
    air: 1 + ADVANTAGES.filter((a) => character.advantages.includes(a.id) && a.element === "air").length,
    earth: 1 + ADVANTAGES.filter((a) => character.advantages.includes(a.id) && a.element === "earth").length,
  }

  const availablePoints = character.disadvantages.length - character.advantages.length

  // Handlers
  const handleBasicInfoChange = (field: 'name' | 'age' | 'description', value: string) => {
    setCharacter(prev => ({ ...prev, [field]: value }))
  }

  const handleTraitsChange = (traits: string[]) => {
    setCharacter(prev => ({ ...prev, personalityTraits: traits }))
  }

  const handleFieldChange = (field: 'background' | 'objective') => (value: string) => {
    setCharacter(prev => ({ ...prev, [field]: value }))
  }

  const handleToggleAdvantage = (id: number) => {
    setCharacter(prev => {
      const isSelected = prev.advantages.includes(id)
      if (isSelected) {
        return { ...prev, advantages: prev.advantages.filter(a => a !== id) }
      }
      // Check if can select (assuming logic is handled here or in component, component just disables button)
      // But for safety:
      const canSelect = availablePoints > 0
      if (canSelect) {
        return { ...prev, advantages: [...prev.advantages, id] }
      }
      return prev
    })
  }

  const handleToggleDisadvantage = (id: number) => {
    setCharacter(prev => {
      const isSelected = prev.disadvantages.includes(id)
      if (isSelected) {
        return { ...prev, disadvantages: prev.disadvantages.filter(d => d !== id) }
      }
      return { ...prev, disadvantages: [...prev.disadvantages, id] }
    })
  }

  // Secret Mock
  const SECRET = "Você é o último descendente da família que construiu a mansão. Um antigo pacto demoníaco ainda vincula seu sangue ao local."

  return (
    <div className="min-h-screen px-4 sm:px-6 py-8 sm:py-12 bg-arcana-bg-primary">
      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1.5 sm:h-2 w-10 sm:w-12 rounded-full transition-all ${s <= step ? "bg-arcana-accent" : "bg-arcana-bg-tertiary"}`}
            />
          ))}
        </div>

        {/* Step 1: Secret Reveal */}
        {step === 1 && (
          <SecretReveal
            secret={SECRET}
            onContinue={() => setStep(2)}
          />
        )}

        {/* Step 2: Basic Info */}
        {step === 2 && (
          <BasicInfoForm
            name={character.name}
            age={character.age}
            description={character.description}
            imageUrl={character.imageUrl}
            onChange={handleBasicInfoChange}
            onContinue={() => setStep(3)}
          />
        )}

        {/* Step 3: Background & Objective */}
        {step === 3 && (
          <BackgroundForm
            personalityTraits={character.personalityTraits}
            background={character.background}
            objective={character.objective}
            onTraitsChange={handleTraitsChange}
            onBackgroundChange={handleFieldChange('background')}
            onObjectiveChange={handleFieldChange('objective')}
            onContinue={() => setStep(4)}
          />
        )}

        {/* Step 4: Advantages & Disadvantages */}
        {step === 4 && (
          <AdvantagesForm
            advantages={ADVANTAGES}
            disadvantages={DISADVANTAGES}
            selectedAdvantages={character.advantages}
            selectedDisadvantages={character.disadvantages}
            elementPoints={elementPoints}
            availablePoints={availablePoints}
            onAdvantageToggle={handleToggleAdvantage}
            onDisadvantageToggle={handleToggleDisadvantage}
            onFinish={() => onNavigate("game-room")}
          />
        )}
      </div>
    </div>
  )
}
