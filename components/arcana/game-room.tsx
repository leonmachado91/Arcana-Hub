"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Sparkles, User, Dice5, Menu, FileText, SkipForward, TrendingUp, Heart, Users, LogOut } from "lucide-react"
import { TestModal } from "./test-modal"
import { CharacterSheet } from "./character-sheet"
import { CombatModal } from "./combat-modal"
import { ProgressModal } from "./progress-modal"
import { StateModal } from "./state-modal"
import { NPCModal } from "./npc-modal"
import { TarotDrawModal } from "./tarot-draw-modal"
import { ConfirmationDialog } from "./confirmation-dialog"
import { NotificationSystem, useNotifications } from "./notification-system"
import { PresenceIndicator } from "./presence-indicator"
import type { Screen } from "@/app/page"

interface GameRoomProps {
  onNavigate: (screen: Screen) => void
  userData?: any
}

const TAROT_CARDS = {
  verb: "Descobrir",
  theme: "Traição",
  adjective: "Sombrio",
  emotion: "Medo",
}

const INITIAL_PLAYERS = [
  {
    id: 1,
    name: "Helena",
    character: "Madame Ravencroft",
    progress: 7,
    states: ["Ferida"],
    isNarrator: true,
    isCurrentUser: false,
    isOnline: true,
    isActiveTurn: false,
  },
  {
    id: 2,
    name: "Marcus",
    character: "Dr. Ashford",
    progress: 5,
    states: [],
    isNarrator: false,
    isCurrentUser: false,
    isOnline: true,
    isActiveTurn: false,
  },
  {
    id: 3,
    name: "Luna",
    character: "Irmã Catherine",
    progress: 4,
    states: ["Amedrontada"],
    isNarrator: false,
    isCurrentUser: false,
    isOnline: false,
    lastSeen: new Date(Date.now() - 300000),
    isActiveTurn: false,
  },
  {
    id: 4,
    name: "Você",
    character: "Lord Blackwood",
    progress: 6,
    states: ["Intrigado"],
    isNarrator: false,
    isCurrentUser: true,
    isOnline: true,
    isActiveTurn: true,
  },
]

export function GameRoom({ onNavigate, userData }: GameRoomProps) {
  const [showTarot, setShowTarot] = useState(true)
  const [showTest, setShowTest] = useState(false)
  const [showSheet, setShowSheet] = useState(false)
  const [showCombat, setShowCombat] = useState(false)
  const [showProgress, setShowProgress] = useState(false)
  const [showStates, setShowStates] = useState(false)
  const [showNPCs, setShowNPCs] = useState(false)
  const [showTarotDraw, setShowTarotDraw] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [confirmLeave, setConfirmLeave] = useState(false)
  const [confirmEndScene, setConfirmEndScene] = useState(false)
  const [currentScene, setCurrentScene] = useState(1)
  const [players, setPlayers] = useState(INITIAL_PLAYERS)
  const [tarotCards, setTarotCards] = useState(TAROT_CARDS)

  const { notifications, addNotification, dismissNotification, markAsRead } = useNotifications()

  const currentNarrator = players.find((p) => p.isNarrator)
  const isUserNarrator = currentNarrator?.isCurrentUser

  const handleEndScene = () => {
    setShowTarot(false)
    setConfirmEndScene(false)

    const currentNarratorIndex = players.findIndex((p) => p.isNarrator)
    const nextNarratorIndex = (currentNarratorIndex + 1) % players.length

    const updatedPlayers = players.map((p, i) => ({
      ...p,
      isNarrator: i === nextNarratorIndex,
    }))

    const nextNarrator = updatedPlayers[nextNarratorIndex]

    setPlayers(updatedPlayers)
    setCurrentScene(currentScene + 1)

    addNotification({
      type: "scene",
      title: "Nova Cena Iniciada",
      message: `${nextNarrator.name} agora é o narrador da Cena ${currentScene + 1}.`,
      urgent: true,
    })

    if (nextNarrator.isCurrentUser) {
      setTimeout(() => setShowTarotDraw(true), 1000)
    }

    setTimeout(() => setShowTarot(true), 500)
  }

  const handleCardsDrawn = (cards: { verb: string; theme: string; adjective: string; emotion: string }) => {
    setTarotCards(cards)
    addNotification({
      type: "scene",
      title: "Cartas Reveladas",
      message: `Novas cartas foram sorteadas para esta cena: ${cards.verb}, ${cards.theme}, ${cards.adjective}, ${cards.emotion}`,
      urgent: false,
    })
  }

  const handlePassTurn = () => {
    const currentTurnIndex = players.findIndex((p) => p.isActiveTurn)
    const nextTurnIndex = (currentTurnIndex + 1) % players.length

    const updatedPlayers = players.map((p, i) => ({
      ...p,
      isActiveTurn: i === nextTurnIndex,
    }))

    const nextPlayer = updatedPlayers[nextTurnIndex]
    setPlayers(updatedPlayers)

    addNotification({
      type: "scene",
      title: "Turno Passado",
      message: `Agora é a vez de ${nextPlayer.name} (${nextPlayer.character}).`,
      urgent: !nextPlayer.isCurrentUser,
    })
  }

  const handleLeaveGame = () => {
    setConfirmLeave(false)
    onNavigate("main-menu")
  }

  const currentPlayer = players.find((p) => p.isActiveTurn)
  const isUserTurn = currentPlayer?.isCurrentUser

  return (
    <div className="min-h-screen p-3 sm:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-3 sm:gap-4">
        {/* Main Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="flex-1">
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FDF6E3] mb-1">
                Cena {currentScene}
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <p className="text-[#C4B5A0]">Narrador:</p>
                <Badge className="bg-[#FFA500] text-black font-semibold text-xs">{currentNarrator?.name}</Badge>
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-1 text-sm">
                <p className="text-[#C4B5A0]">Turno:</p>
                <Badge className="bg-blue-500 text-white font-semibold animate-pulse text-xs">
                  {currentPlayer?.name}
                </Badge>
              </div>
            </div>

            <div className="flex gap-2 flex-wrap sm:flex-nowrap">
              {isUserNarrator && (
                <>
                  <Button
                    onClick={() => setShowTarotDraw(true)}
                    className="flex-1 sm:flex-none bg-[#1A1A1A] border border-[#FFA500] hover:bg-[#FFA500]/10 text-[#FFA500] font-semibold text-sm h-10 sm:h-auto"
                  >
                    <Sparkles className="h-4 w-4 sm:mr-2" />
                    <span className="hidden sm:inline">Tirar Cartas</span>
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => setShowNPCs(true)}
                    className="bg-[#1A1A1A] border-[#333333] text-[#FFA500] h-10 w-10"
                  >
                    <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                  </Button>
                  <Button
                    onClick={() => setConfirmEndScene(true)}
                    className="flex-1 sm:flex-none bg-gradient-to-r from-[#FFA500] to-[#E69500] hover:from-[#E69500] hover:to-[#CC8400] text-black font-semibold text-sm h-10 sm:h-auto"
                  >
                    <SkipForward className="h-4 w-4 sm:mr-2" />
                    <span className="hidden sm:inline">Finalizar Cena</span>
                  </Button>
                </>
              )}
              <Button
                size="icon"
                variant="outline"
                onClick={() => setShowSheet(true)}
                className="bg-[#1A1A1A] border-[#333333] text-[#FFA500] h-10 w-10"
              >
                <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={() => setShowMenu(!showMenu)}
                className="bg-[#1A1A1A] border-[#333333] text-[#FFA500] h-10 w-10"
              >
                <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </div>
          </div>

          {/* Menu Dropdown */}
          {showMenu && (
            <Card className="fixed right-3 top-20 sm:absolute sm:right-4 sm:top-24 z-50 bg-[#1A1A1A] border-[#333333] p-2 w-48 animate-in fade-in slide-in-from-top-2 duration-200 shadow-2xl">
              <Button
                onClick={() => {
                  setShowMenu(false)
                  setConfirmLeave(true)
                }}
                variant="ghost"
                className="w-full justify-start text-red-500 hover:text-red-400 hover:bg-red-500/10 h-12"
              >
                <LogOut className="h-5 w-5 mr-2" />
                Sair da Partida
              </Button>
            </Card>
          )}

          {/* Tarot Cards */}
          {showTarot && (
            <Card className="bg-gradient-to-br from-[#FFA500]/10 to-transparent border-[#FFA500] p-4 sm:p-6 mb-4 sm:mb-6 animate-in fade-in duration-500">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-[#FFA500]" />
                <h2 className="font-serif text-lg sm:text-xl text-[#FDF6E3]">Cartas da Cena</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {Object.entries(tarotCards).map(([type, word]) => (
                  <div
                    key={type}
                    className="bg-[#1A1A1A] p-3 sm:p-4 rounded-lg text-center border border-[#333333] min-h-[70px] sm:min-h-[80px] flex flex-col justify-center"
                  >
                    <p className="text-[#C4B5A0] text-[10px] sm:text-xs mb-1 uppercase">{type}</p>
                    <p className="text-[#FDF6E3] font-semibold text-sm sm:text-lg">{word}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Players Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
            {players.map((player) => (
              <Card
                key={player.id}
                className={`bg-[#1A1A1A] p-3 sm:p-4 transition-all ${
                  player.isNarrator
                    ? "border-[#FFA500] ring-2 ring-[#FFA500]/20"
                    : player.isActiveTurn
                      ? "border-blue-500 ring-2 ring-blue-500/20"
                      : "border-[#333333]"
                } ${!player.isOnline ? "opacity-60" : ""}`}
              >
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="relative flex-shrink-0">
                    <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
                      <AvatarImage src={`/.jpg?height=48&width=48&query=${player.name}`} />
                      <AvatarFallback>{player.name[0]}</AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#1A1A1A] ${
                        player.isOnline ? "bg-green-500 animate-pulse" : "bg-gray-500"
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="min-w-0 flex-1">
                        <h3
                          className={`font-semibold text-sm sm:text-base truncate ${
                            player.states.some((s) => s.includes("Ferida"))
                              ? "text-red-400"
                              : player.states.length > 0
                                ? "text-yellow-400"
                                : "text-[#FDF6E3]"
                          }`}
                        >
                          {player.character}
                        </h3>
                        <p className="text-[#C4B5A0] text-xs sm:text-sm truncate">{player.name}</p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-1 flex-shrink-0">
                        {player.isNarrator && (
                          <Badge className="bg-[#FFA500] text-black text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5">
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

                    {/* Progress track */}
                    <div className="mb-2">
                      <p className="text-[#C4B5A0] text-xs mb-1">Progresso: {player.progress}/40</p>
                      <div className="flex gap-1">
                        {Array.from({ length: 10 }).map((_, i) => (
                          <div
                            key={i}
                            className={`h-1.5 sm:h-2 flex-1 rounded-full ${
                              i < Math.floor(player.progress / 4) ? "bg-[#FFA500]" : "bg-[#333333]"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {player.states.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {player.states.map((state, i) => {
                          const isWounded = state.includes("Ferida")
                          const isFeared = state.includes("Amedrontada")

                          return (
                            <Badge
                              key={i}
                              variant="outline"
                              className={`text-[10px] sm:text-xs px-1.5 py-0.5 ${
                                isWounded
                                  ? "border-red-500 text-red-500"
                                  : isFeared
                                    ? "border-yellow-500 text-yellow-500"
                                    : "border-blue-500 text-blue-500"
                              }`}
                            >
                              {state}
                            </Badge>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
            <Button
              onClick={() => setShowStates(true)}
              className="bg-[#1A1A1A] border border-[#333333] hover:border-[#FFA500] text-[#FDF6E3] h-12 sm:h-auto sm:py-4 transition-all text-sm"
              variant="outline"
            >
              <Heart className="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              <span className="truncate">Estados</span>
            </Button>

            <Button
              onClick={() => setShowProgress(true)}
              className="bg-[#1A1A1A] border border-[#333333] hover:border-[#FFA500] text-[#FDF6E3] h-12 sm:h-auto sm:py-4 transition-all text-sm"
              variant="outline"
            >
              <TrendingUp className="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              <span className="truncate">+Progresso</span>
            </Button>

            <Button
              onClick={() => setShowTest(true)}
              className="bg-[#1A1A1A] border border-[#333333] hover:border-[#FFA500] text-[#FDF6E3] h-12 sm:h-auto sm:py-4 transition-all text-sm"
              variant="outline"
            >
              <User className="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              <span className="truncate">Teste</span>
            </Button>

            <Button
              onClick={() => setShowCombat(true)}
              className="bg-[#1A1A1A] border border-[#333333] hover:border-[#FFA500] text-[#FDF6E3] h-12 sm:h-auto sm:py-4 transition-all text-sm"
              variant="outline"
            >
              <Dice5 className="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              <span className="truncate">Combate</span>
            </Button>

            <Button
              onClick={isUserTurn ? handlePassTurn : undefined}
              className={`col-span-2 sm:col-span-1 h-12 sm:h-auto sm:py-4 transition-all font-semibold text-sm ${
                isUserTurn
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
                  : "bg-[#1A1A1A] border border-[#333333] text-[#666666] cursor-not-allowed"
              }`}
              disabled={!isUserTurn}
            >
              <SkipForward className="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              <span className="truncate">{isUserTurn ? "Passar Turno" : "Aguardando"}</span>
            </Button>
          </div>

          {!isUserTurn && (
            <Card className="mt-3 sm:mt-4 bg-blue-500/10 border-blue-500/30 p-2 sm:p-3 animate-pulse">
              <p className="text-blue-400 text-xs sm:text-sm text-center">
                É o turno de {currentPlayer?.name}. Aguarde sua vez.
              </p>
            </Card>
          )}

          {isUserTurn && (
            <Card className="mt-3 sm:mt-4 bg-[#FFA500]/10 border-[#FFA500]/30 p-2 sm:p-3">
              <p className="text-[#FFA500] text-xs sm:text-sm text-center font-semibold">
                É o seu turno! Clique em "Passar Turno" quando terminar.
              </p>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="hidden lg:block w-72 space-y-4">
          <PresenceIndicator
            players={players.map((p) => ({
              id: p.id.toString(),
              name: p.name,
              character: p.character,
              isOnline: p.isOnline,
              lastSeen: p.lastSeen,
            }))}
          />
        </div>
      </div>

      {/* Notification System */}
      <NotificationSystem notifications={notifications} onDismiss={dismissNotification} onMarkRead={markAsRead} />

      {/* Modals */}
      <TestModal open={showTest} onClose={() => setShowTest(false)} isNarrator={isUserNarrator || false} />
      <CharacterSheet open={showSheet} onClose={() => setShowSheet(false)} />
      <CombatModal open={showCombat} onClose={() => setShowCombat(false)} isNarrator={isUserNarrator || false} />
      <ProgressModal open={showProgress} onClose={() => setShowProgress(false)} />
      <StateModal open={showStates} onClose={() => setShowStates(false)} />
      <NPCModal open={showNPCs} onClose={() => setShowNPCs(false)} />
      <TarotDrawModal open={showTarotDraw} onClose={() => setShowTarotDraw(false)} onCardsDrawn={handleCardsDrawn} />

      {/* Confirmation Dialogs */}
      <ConfirmationDialog
        open={confirmLeave}
        onClose={() => setConfirmLeave(false)}
        onConfirm={handleLeaveGame}
        title="Sair da Partida"
        description="Você tem certeza que deseja sair desta partida? Esta ação não pode ser desfeita e você precisará ser convidado novamente para retornar."
        confirmText="Sair"
        cancelText="Cancelar"
        destructive
      />

      <ConfirmationDialog
        open={confirmEndScene}
        onClose={() => setConfirmEndScene(false)}
        onConfirm={handleEndScene}
        title="Finalizar Cena"
        description="Você tem certeza que deseja finalizar esta cena? O próximo jogador na ordem se tornará o narrador e novas cartas de tarô serão sorteadas."
        confirmText="Finalizar Cena"
        cancelText="Continuar Narrando"
      />
    </div>
  )
}
