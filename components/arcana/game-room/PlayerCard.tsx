"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface PlayerState {
    id: string
    name: string
    intensity?: "Leve" | "Moderado" | "Grave"
}

export interface GamePlayer {
    id: number | string
    name: string
    character: string
    progress: number
    states: string[]
    isNarrator: boolean
    isCurrentUser: boolean
    isOnline: boolean
    isActiveTurn: boolean
    lastSeen?: Date
    avatar_url?: string
}

interface PlayerCardProps {
    player: GamePlayer
}

/**
 * Card individual de um jogador na sala de jogo
 * Exibe avatar, nome, personagem, progresso e estados
 */
export function PlayerCard({ player }: PlayerCardProps) {
    const getStateColor = (state: string) => {
        if (state.includes("Ferida") || state.includes("Grave")) {
            return "border-state-grave text-state-grave"
        }
        if (state.includes("Amedrontada") || state.includes("Moderado")) {
            return "border-state-moderado text-state-moderado"
        }
        return "border-state-leve text-state-leve"
    }

    const getNameColor = () => {
        if (player.states.some((s) => s.includes("Ferida") || s.includes("Grave"))) {
            return "text-state-grave"
        }
        if (player.states.length > 0) {
            return "text-state-moderado"
        }
        return "text-arcana-text-primary"
    }

    return (
        <Card
            className={`bg-arcana-bg-secondary p-3 sm:p-4 transition-all ${player.isNarrator
                ? "border-arcana-accent ring-2 ring-arcana-accent/20"
                : player.isActiveTurn
                    ? "border-blue-500 ring-2 ring-blue-500/20"
                    : "border-arcana-border"
                } ${!player.isOnline ? "opacity-60" : ""}`}
        >
            <div className="flex items-start gap-2 sm:gap-3">
                {/* Avatar */}
                <div className="relative shrink-0">
                    <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
                        <AvatarImage src={player.avatar_url || `/.jpg?height=48&width=48&query=${player.name}`} />
                        <AvatarFallback>{player.name[0]}</AvatarFallback>
                    </Avatar>
                    <div
                        className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-arcana-bg-secondary ${player.isOnline ? "bg-green-500 animate-pulse" : "bg-gray-500"
                            }`}
                    />
                </div>

                <div className="flex-1 min-w-0">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="min-w-0 flex-1">
                            <h3 className={`font-semibold text-sm sm:text-base truncate ${getNameColor()}`}>
                                {player.character}
                            </h3>
                            <p className="text-arcana-text-secondary text-xs sm:text-sm truncate">
                                {player.name}
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-1 shrink-0">
                            {player.isNarrator && (
                                <Badge className="bg-arcana-accent text-black text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5">
                                    Narrando
                                </Badge>
                            )}
                            {player.isActiveTurn && (
                                <Badge className="bg-blue-500 text-white animate-pulse text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5">
                                    Turno
                                </Badge>
                            )}
                        </div>
                    </div>

                    {/* Progress Track */}
                    <div className="mb-2">
                        <p className="text-arcana-text-secondary text-xs mb-1">
                            Progresso: {player.progress}/40
                        </p>
                        <div className="flex gap-1">
                            {Array.from({ length: 10 }).map((_, i) => (
                                <div
                                    key={i}
                                    className={`h-1.5 sm:h-2 flex-1 rounded-full ${i < Math.floor(player.progress / 4)
                                        ? "bg-arcana-accent"
                                        : "bg-arcana-border"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* States */}
                    {player.states.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                            {player.states.map((state, i) => (
                                <Badge
                                    key={i}
                                    variant="outline"
                                    className={`text-[10px] sm:text-xs px-1.5 py-0.5 ${getStateColor(state)}`}
                                >
                                    {state}
                                </Badge>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Card>
    )
}
