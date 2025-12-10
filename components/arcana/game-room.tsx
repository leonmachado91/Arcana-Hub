"use client"

import { useState, useEffect } from "react"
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
import { GameHeader } from "./game-room/GameHeader"
import { TarotDisplay } from "./game-room/TarotDisplay"
import { PlayerGrid, GamePlayer } from "./game-room/PlayerGrid"
import { ActionBar } from "./game-room/ActionBar"
import type { Screen } from "@/lib/types/ui.types"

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

const INITIAL_PLAYERS: GamePlayer[] = [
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
  const [players, setPlayers] = useState<GamePlayer[]>(INITIAL_PLAYERS)
  const [tarotCards, setTarotCards] = useState(TAROT_CARDS)

  const { notifications, addNotification, dismissNotification, markAsRead } = useNotifications()

  const currentNarrator = players.find((p) => p.isNarrator)
  const isUserNarrator = currentNarrator?.isCurrentUser

  // Identify current turn player
  const currentPlayer = players.find((p) => p.isActiveTurn)
  const isUserTurn = currentPlayer?.isCurrentUser || false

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

  return (
    <div className="min-h-screen p-3 sm:p-4 lg:p-6 bg-arcana-bg-primary">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-3 sm:gap-4">
        {/* Main Content */}
        <div className="flex-1">
          <GameHeader
            currentScene={currentScene}
            narratorName={currentNarrator?.name || ""}
            currentPlayerName={currentPlayer?.name || ""}
            isUserNarrator={isUserNarrator || false}
            showMenu={showMenu}
            onToggleMenu={() => setShowMenu(!showMenu)}
            onOpenSheet={() => setShowSheet(true)}
            onOpenTarotDraw={() => setShowTarotDraw(true)}
            onOpenNPCs={() => setShowNPCs(true)}
            onEndScene={() => setConfirmEndScene(true)}
            onLeaveGame={() => setConfirmLeave(true)}
          />

          <TarotDisplay
            cards={tarotCards}
            visible={showTarot}
          />

          <PlayerGrid
            players={players}
          />

          <ActionBar
            isUserTurn={isUserTurn}
            currentPlayerName={currentPlayer?.name || ""}
            onOpenStates={() => setShowStates(true)}
            onOpenProgress={() => setShowProgress(true)}
            onOpenTest={() => setShowTest(true)}
            onOpenCombat={() => setShowCombat(true)}
            onPassTurn={handlePassTurn}
          />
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
