"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

interface BackgroundFormProps {
    personalityTraits: string[]
    background: string
    objective: string
    onTraitsChange: (traits: string[]) => void
    onBackgroundChange: (value: string) => void
    onObjectiveChange: (value: string) => void
    onContinue: () => void
}

/**
 * Step 3: Formulário de história, traços de personalidade e objetivo
 */
export function BackgroundForm({
    personalityTraits,
    background,
    objective,
    onTraitsChange,
    onBackgroundChange,
    onObjectiveChange,
    onContinue,
}: BackgroundFormProps) {
    const [newTrait, setNewTrait] = useState("")

    const addTrait = () => {
        if (newTrait.trim()) {
            onTraitsChange([...personalityTraits, newTrait.trim()])
            setNewTrait("")
        }
    }

    const removeTrait = (index: number) => {
        onTraitsChange(personalityTraits.filter((_, i) => i !== index))
    }

    return (
        <div>
            <div className="text-center mb-6 sm:mb-8">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-arcana-text-primary mb-3">
                    História e Objetivo
                </h2>
            </div>

            <Card className="bg-arcana-bg-secondary border-arcana-border p-4 sm:p-6 space-y-5 sm:space-y-6">
                {/* Personality Traits */}
                <div className="space-y-2">
                    <Label className="text-arcana-text-secondary text-sm sm:text-base">
                        Traços de Personalidade
                    </Label>
                    <div className="flex gap-2 mb-2">
                        <Input
                            value={newTrait}
                            onChange={(e) => setNewTrait(e.target.value)}
                            placeholder="Ex: Corajoso, Cauteloso..."
                            className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary h-12 text-base"
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault()
                                    addTrait()
                                }
                            }}
                        />
                        <Button
                            type="button"
                            onClick={addTrait}
                            className="bg-arcana-border hover:bg-arcana-accent text-arcana-text-primary h-12 px-4 shrink-0"
                        >
                            +
                        </Button>
                    </div>
                    {personalityTraits.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {personalityTraits.map((trait, i) => (
                                <Badge
                                    key={i}
                                    variant="outline"
                                    className="border-arcana-accent text-arcana-accent bg-arcana-accent/10 px-3 py-1.5 text-sm"
                                >
                                    {trait}
                                    <button
                                        onClick={() => removeTrait(i)}
                                        className="ml-2 hover:text-red-500 text-base"
                                    >
                                        ×
                                    </button>
                                </Badge>
                            ))}
                        </div>
                    )}
                </div>

                {/* Background */}
                <div className="space-y-2">
                    <Label className="text-arcana-text-secondary text-sm sm:text-base">Background</Label>
                    <Textarea
                        value={background}
                        onChange={(e) => onBackgroundChange(e.target.value)}
                        placeholder="Conte a história do seu personagem..."
                        className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary min-h-[100px] text-base"
                    />
                </div>

                {/* Objective */}
                <div className="space-y-2">
                    <Label className="text-arcana-text-secondary text-sm sm:text-base">
                        Objetivo Principal
                    </Label>
                    <Textarea
                        value={objective}
                        onChange={(e) => onObjectiveChange(e.target.value)}
                        placeholder="O que seu personagem busca alcançar?"
                        className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary min-h-[100px] text-base"
                    />
                </div>

                <Button
                    onClick={onContinue}
                    className="w-full bg-gradient-arcana text-black font-semibold h-12 text-base"
                >
                    Continuar
                </Button>
            </Card>
        </div>
    )
}
