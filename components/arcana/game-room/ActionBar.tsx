"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
    Dice5,
    Heart,
    SkipForward,
    TrendingUp,
    User
} from "lucide-react"

interface ActionBarProps {
    isUserTurn: boolean
    currentPlayerName: string
    onOpenStates: () => void
    onOpenProgress: () => void
    onOpenTest: () => void
    onOpenCombat: () => void
    onPassTurn: () => void
}

/**
 * Barra de aÃ§Ãµes do jogador
 * Exibe botÃµes para estados, progresso, teste, combate e passar turno
 */
export function ActionBar({
    isUserTurn,
    currentPlayerName,
    onOpenStates,
    onOpenProgress,
    onOpenTest,
    onOpenCombat,
    onPassTurn,
}: ActionBarProps) {
    return (
        <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
                <Button
                    onClick={onOpenStates}
                    className="bg-arcana-bg-secondary border border-arcana-border hover:border-arcana-accent text-arcana-text-primary h-12 sm:h-auto sm:py-4 transition-all text-sm"
                    variant="outline"
                >
                    <Heart className="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="truncate">Estados</span>
                </Button>

                <Button
                    onClick={onOpenProgress}
                    className="bg-arcana-bg-secondary border border-arcana-border hover:border-arcana-accent text-arcana-text-primary h-12 sm:h-auto sm:py-4 transition-all text-sm"
                    variant="outline"
                >
                    <TrendingUp className="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="truncate">+Progresso</span>
                </Button>

                <Button
                    onClick={onOpenTest}
                    className="bg-arcana-bg-secondary border border-arcana-border hover:border-arcana-accent text-arcana-text-primary h-12 sm:h-auto sm:py-4 transition-all text-sm"
                    variant="outline"
                >
                    <User className="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="truncate">Teste</span>
                </Button>

                <Button
                    onClick={onOpenCombat}
                    className="bg-arcana-bg-secondary border border-arcana-border hover:border-arcana-accent text-arcana-text-primary h-12 sm:h-auto sm:py-4 transition-all text-sm"
                    variant="outline"
                >
                    <Dice5 className="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="truncate">Combate</span>
                </Button>

                <Button
                    onClick={isUserTurn ? onPassTurn : undefined}
                    className={`col-span-2 sm:col-span-1 h-12 sm:h-auto sm:py-4 transition-all font-semibold text-sm ${isUserTurn
                        ? "bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
                        : "bg-arcana-bg-secondary border border-arcana-border text-arcana-text-muted cursor-not-allowed"
                        }`}
                    disabled={!isUserTurn}
                >
                    <SkipForward className="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="truncate">{isUserTurn ? "Passar Turno" : "Aguardando"}</span>
                </Button>
            </div>

            {/* Turn Indicator */}
            {!isUserTurn && (
                <Card className="mt-3 sm:mt-4 bg-blue-500/10 border-blue-500/30 p-2 sm:p-3 animate-pulse">
                    <p className="text-blue-400 text-xs sm:text-sm text-center">
                        E o turno de {currentPlayerName}. Aguarde sua vez.
                    </p>
                </Card>
            )}

            {isUserTurn && (
                <Card className="mt-3 sm:mt-4 bg-arcana-accent/10 border-arcana-accent/30 p-2 sm:p-3">
                    <p className="text-arcana-accent text-xs sm:text-sm text-center font-semibold">
                        E o seu turno! Clique em Passar Turno quando terminar.
                    </p>
                </Card>
            )}
        </>
    )
}
