"use client"

import { PlayerCard, type GamePlayer } from "./PlayerCard"

interface PlayerGridProps {
    players: GamePlayer[]
}

/**
 * Grid de jogadores na sala de jogo
 */
export function PlayerGrid({ players }: PlayerGridProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
            {players.map((player) => (
                <PlayerCard key={player.id} player={player} />
            ))}
        </div>
    )
}

export type { GamePlayer }
