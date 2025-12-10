/**
 * Store de jogo - gerencia estado da sala de jogo e campanha atual
 * @module gameStore
 * 
 * Este store será integrado com Supabase Realtime para sincronização
 */
import { create } from 'zustand'
import type {
    Campaign,
    CampaignPlayer,
    PublicCharacter,
    TarotDisplay,
    ActiveState,
    GamePlayer,
} from '@/lib/types'

interface GameStore {
    // Campaign data
    campaign: Campaign | null
    players: GamePlayer[]

    // Game state
    currentScene: number
    currentNarratorId: string | null
    currentTurnPlayerId: string | null
    tarotCards: TarotDisplay | null

    // Connection state
    isConnected: boolean
    isReconnecting: boolean

    // Actions - Campaign
    setCampaign: (campaign: Campaign | null) => void
    updateCampaign: (updates: Partial<Campaign>) => void

    // Actions - Players
    setPlayers: (players: GamePlayer[]) => void
    addPlayer: (player: GamePlayer) => void
    removePlayer: (playerId: string) => void
    updatePlayer: (playerId: string, updates: Partial<GamePlayer>) => void
    setPlayerOnline: (playerId: string, isOnline: boolean) => void

    // Actions - Game state
    setScene: (sceneNumber: number, narratorId: string) => void
    setTurn: (playerId: string) => void
    setTarotCards: (cards: TarotDisplay | null) => void
    addStateToPlayer: (playerId: string, state: ActiveState) => void
    removeStateFromPlayer: (playerId: string, stateId: string) => void
    updatePlayerProgress: (playerId: string, progress: number) => void

    // Actions - Connection
    setConnected: (isConnected: boolean) => void
    setReconnecting: (isReconnecting: boolean) => void

    // Actions - Reset
    reset: () => void
}

const initialState = {
    campaign: null,
    players: [],
    currentScene: 1,
    currentNarratorId: null,
    currentTurnPlayerId: null,
    tarotCards: null,
    isConnected: false,
    isReconnecting: false,
}

/**
 * Store global para gerenciamento do estado do jogo
 * Será sincronizado com Supabase Realtime
 */
export const useGameStore = create<GameStore>()((set, get) => ({
    ...initialState,

    // Campaign actions
    setCampaign: (campaign) => set({
        campaign,
        currentScene: campaign?.current_scene ?? 1,
        currentNarratorId: campaign?.current_narrator_id ?? null,
        currentTurnPlayerId: campaign?.current_turn_player_id ?? null,
    }),

    updateCampaign: (updates) => set((state) => ({
        campaign: state.campaign ? { ...state.campaign, ...updates } : null,
    })),

    // Player actions
    setPlayers: (players) => set({ players }),

    addPlayer: (player) => set((state) => ({
        players: [...state.players, player],
    })),

    removePlayer: (playerId) => set((state) => ({
        players: state.players.filter((p) => p.id !== playerId),
    })),

    updatePlayer: (playerId, updates) => set((state) => ({
        players: state.players.map((p) =>
            p.id === playerId ? { ...p, ...updates } : p
        ),
    })),

    setPlayerOnline: (playerId, isOnline) => set((state) => ({
        players: state.players.map((p) =>
            p.id === playerId ? { ...p, isOnline, lastSeen: isOnline ? undefined : new Date() } : p
        ),
    })),

    // Game state actions
    setScene: (sceneNumber, narratorId) => set((state) => ({
        currentScene: sceneNumber,
        currentNarratorId: narratorId,
        players: state.players.map((p) => ({
            ...p,
            isNarrator: p.id === narratorId,
        })),
    })),

    setTurn: (playerId) => set((state) => ({
        currentTurnPlayerId: playerId,
        players: state.players.map((p) => ({
            ...p,
            isActiveTurn: p.id === playerId,
        })),
    })),

    setTarotCards: (cards) => set({ tarotCards: cards }),

    addStateToPlayer: (playerId, state) => set((store) => ({
        players: store.players.map((p) =>
            p.id === playerId
                ? { ...p, states: [...p.states, state] }
                : p
        ),
    })),

    removeStateFromPlayer: (playerId, stateId) => set((store) => ({
        players: store.players.map((p) =>
            p.id === playerId
                ? { ...p, states: p.states.filter((s) => s.id !== stateId) }
                : p
        ),
    })),

    updatePlayerProgress: (playerId, progress) => set((state) => ({
        players: state.players.map((p) =>
            p.id === playerId ? { ...p, progress } : p
        ),
    })),

    // Connection actions
    setConnected: (isConnected) => set({ isConnected }),
    setReconnecting: (isReconnecting) => set({ isReconnecting }),

    // Reset
    reset: () => set(initialState),
}))
