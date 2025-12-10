"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
    Sparkles,
    Menu,
    FileText,
    SkipForward,
    Users,
    LogOut
} from "lucide-react"

interface GameHeaderProps {
    currentScene: number
    narratorName: string
    currentPlayerName: string
    isUserNarrator: boolean
    showMenu: boolean
    onToggleMenu: () => void
    onOpenSheet: () => void
    onOpenTarotDraw: () => void
    onOpenNPCs: () => void
    onEndScene: () => void
    onLeaveGame: () => void
}

/**
 * Cabeçalho da sala de jogo
 * Exibe informações da cena, narrador, turno e botões de ação
 */
export function GameHeader({
    currentScene,
    narratorName,
    currentPlayerName,
    isUserNarrator,
    showMenu,
    onToggleMenu,
    onOpenSheet,
    onOpenTarotDraw,
    onOpenNPCs,
    onEndScene,
    onLeaveGame,
}: GameHeaderProps) {
    return (
        <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="flex-1">
                    <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-arcana-text-primary mb-1">
                        Cena {currentScene}
                    </h1>
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                        <p className="text-arcana-text-secondary">Narrador:</p>
                        <Badge className="bg-arcana-accent text-black font-semibold text-xs">
                            {narratorName}
                        </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-sm">
                        <p className="text-arcana-text-secondary">Turno:</p>
                        <Badge className="bg-blue-500 text-white font-semibold animate-pulse text-xs">
                            {currentPlayerName}
                        </Badge>
                    </div>
                </div>

                <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                    {isUserNarrator && (
                        <>
                            <Button
                                onClick={onOpenTarotDraw}
                                className="flex-1 sm:flex-none bg-arcana-bg-secondary border border-arcana-accent hover:bg-arcana-accent/10 text-arcana-accent font-semibold text-sm h-10 sm:h-auto"
                            >
                                <Sparkles className="h-4 w-4 sm:mr-2" />
                                <span className="hidden sm:inline">Tirar Cartas</span>
                            </Button>
                            <Button
                                size="icon"
                                variant="outline"
                                onClick={onOpenNPCs}
                                className="bg-arcana-bg-secondary border-arcana-border text-arcana-accent h-10 w-10"
                            >
                                <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                            </Button>
                            <Button
                                onClick={onEndScene}
                                className="flex-1 sm:flex-none bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold text-sm h-10 sm:h-auto"
                            >
                                <SkipForward className="h-4 w-4 sm:mr-2" />
                                <span className="hidden sm:inline">Finalizar Cena</span>
                            </Button>
                        </>
                    )}
                    <Button
                        size="icon"
                        variant="outline"
                        onClick={onOpenSheet}
                        className="bg-arcana-bg-secondary border-arcana-border text-arcana-accent h-10 w-10"
                    >
                        <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
                    </Button>
                    <Button
                        size="icon"
                        variant="outline"
                        onClick={onToggleMenu}
                        className="bg-arcana-bg-secondary border-arcana-border text-arcana-accent h-10 w-10"
                    >
                        <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
                    </Button>
                </div>
            </div>

            {/* Menu Dropdown */}
            {showMenu && (
                <Card className="fixed right-3 top-20 sm:absolute sm:right-4 sm:top-24 z-50 bg-arcana-bg-secondary border-arcana-border p-2 w-48 animate-in fade-in slide-in-from-top-2 duration-200 shadow-2xl">
                    <Button
                        onClick={onLeaveGame}
                        variant="ghost"
                        className="w-full justify-start text-red-500 hover:text-red-400 hover:bg-red-500/10 h-12"
                    >
                        <LogOut className="h-5 w-5 mr-2" />
                        Sair da Partida
                    </Button>
                </Card>
            )}
        </>
    )
}
