"use client"

import { Card } from "@/components/ui/card"
import { Sparkles } from "lucide-react"

interface TarotCards {
    verb: string
    theme: string
    adjective: string
    emotion: string
}

interface TarotDisplayProps {
    cards: TarotCards
    visible: boolean
}

const CARD_LABELS: Record<keyof TarotCards, string> = {
    verb: "Verbo",
    theme: "Tema",
    adjective: "Adjetivo",
    emotion: "Emoção",
}

/**
 * Exibe as cartas de tarô da cena atual
 */
export function TarotDisplay({ cards, visible }: TarotDisplayProps) {
    if (!visible) return null

    return (
        <Card className="bg-linear-to-br from-arcana-accent/10 to-transparent border-arcana-accent p-4 sm:p-6 mb-4 sm:mb-6 animate-in fade-in duration-500">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-arcana-accent" />
                <h2 className="font-serif text-lg sm:text-xl text-arcana-text-primary">
                    Cartas da Cena
                </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {(Object.keys(cards) as Array<keyof TarotCards>).map((type) => (
                    <div
                        key={type}
                        className="bg-arcana-bg-secondary p-3 sm:p-4 rounded-lg text-center border border-arcana-border min-h-[70px] sm:min-h-[80px] flex flex-col justify-center"
                    >
                        <p className="text-arcana-text-secondary text-[10px] sm:text-xs mb-1 uppercase">
                            {CARD_LABELS[type]}
                        </p>
                        <p className="text-arcana-text-primary font-semibold text-sm sm:text-lg">
                            {cards[type]}
                        </p>
                    </div>
                ))}
            </div>
        </Card>
    )
}

export type { TarotCards }
