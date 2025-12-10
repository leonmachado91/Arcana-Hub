"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Flame, Droplet, Wind, Mountain, type LucideIcon } from "lucide-react"

export interface Advantage {
    id: number
    name: string
    element: 'fire' | 'water' | 'air' | 'earth'
    icon: LucideIcon
}

export interface Disadvantage {
    id: number
    name: string
}

export interface ElementPoints {
    fire: number
    water: number
    air: number
    earth: number
}

interface AdvantagesFormProps {
    advantages: Advantage[]
    disadvantages: Disadvantage[]
    selectedAdvantages: number[]
    selectedDisadvantages: number[]
    elementPoints: ElementPoints
    availablePoints: number
    onAdvantageToggle: (id: number) => void
    onDisadvantageToggle: (id: number) => void
    onFinish: () => void
}

const ELEMENT_CONFIG = {
    fire: { icon: Flame, className: "text-element-fire border-element-fire" },
    water: { icon: Droplet, className: "text-element-water border-element-water" },
    air: { icon: Wind, className: "text-element-air border-element-air" },
    earth: { icon: Mountain, className: "text-element-earth border-element-earth" },
}

/**
 * Step 4: Seleção de vantagens e desvantagens + display de pontos de elementos
 */
export function AdvantagesForm({
    advantages,
    disadvantages,
    selectedAdvantages,
    selectedDisadvantages,
    elementPoints,
    availablePoints,
    onAdvantageToggle,
    onDisadvantageToggle,
    onFinish,
}: AdvantagesFormProps) {
    return (
        <div>
            <div className="text-center mb-6 sm:mb-8">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-arcana-text-primary mb-3">
                    Vantagens e Desvantagens
                </h2>
                <p className="text-arcana-text-secondary text-sm sm:text-base">
                    Pontos disponíveis: {availablePoints}
                </p>
            </div>

            <div className="space-y-4 sm:space-y-6">
                {/* Disadvantages */}
                <Card className="bg-arcana-bg-secondary border-arcana-border p-4 sm:p-6">
                    <h3 className="font-serif text-lg sm:text-xl text-arcana-text-primary mb-4">
                        Desvantagens
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {disadvantages.map((dis) => (
                            <Button
                                key={dis.id}
                                variant="outline"
                                onClick={() => onDisadvantageToggle(dis.id)}
                                className={`h-12 text-sm ${selectedDisadvantages.includes(dis.id)
                                        ? "bg-red-500/20 border-red-500 text-red-400"
                                        : "bg-arcana-bg-tertiary border-arcana-border text-arcana-text-secondary"
                                    }`}
                            >
                                {dis.name}
                            </Button>
                        ))}
                    </div>
                </Card>

                {/* Advantages */}
                <Card className="bg-arcana-bg-secondary border-arcana-border p-4 sm:p-6">
                    <h3 className="font-serif text-lg sm:text-xl text-arcana-text-primary mb-4">
                        Vantagens
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {advantages.map((adv) => {
                            const Icon = adv.icon
                            const canSelect = availablePoints > 0 || selectedAdvantages.includes(adv.id)
                            return (
                                <Button
                                    key={adv.id}
                                    variant="outline"
                                    disabled={!canSelect}
                                    onClick={() => onAdvantageToggle(adv.id)}
                                    className={`h-12 text-sm ${selectedAdvantages.includes(adv.id)
                                            ? "bg-arcana-accent/20 border-arcana-accent text-arcana-accent"
                                            : "bg-arcana-bg-tertiary border-arcana-border text-arcana-text-secondary"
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
                <Card className="bg-arcana-bg-secondary border-arcana-accent p-4 sm:p-6">
                    <h3 className="font-serif text-lg sm:text-xl text-arcana-text-primary mb-4">
                        Pontos de Elementos
                    </h3>
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        {(Object.keys(elementPoints) as Array<keyof ElementPoints>).map((element) => {
                            const config = ELEMENT_CONFIG[element]
                            const Icon = config.icon
                            const labels = { fire: "Fogo", water: "Água", air: "Ar", earth: "Terra" }

                            return (
                                <div key={element} className="flex items-center gap-2 p-3 bg-arcana-bg-tertiary rounded">
                                    <Icon className={`h-5 w-5 shrink-0 ${config.className.split(' ')[0]}`} />
                                    <span className="text-arcana-text-secondary text-sm truncate">
                                        {labels[element]}:
                                    </span>
                                    <Badge variant="outline" className={`ml-auto ${config.className}`}>
                                        {elementPoints[element]}
                                    </Badge>
                                </div>
                            )
                        })}
                    </div>
                </Card>

                <Button
                    onClick={onFinish}
                    className="w-full bg-gradient-arcana text-black font-semibold h-12 sm:h-14 sm:py-6 text-base"
                >
                    Finalizar Criação
                </Button>
            </div>
        </div>
    )
}
