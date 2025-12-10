/**
 * Tipos relacionados à mecânica de jogo
 * @module game.types
 */

import type { PublicCharacter } from './character.types'
import type { Profile } from './user.types'

/**
 * Tipos de baralho de tarô
 */
export type TarotDeckType = 'Verbo' | 'Tema' | 'Adjetivo' | 'Emoção'

/**
 * Carta de tarô do catálogo estático
 * Corresponde à tabela `static_tarot_cards`
 */
export interface TarotCard {
    id: number
    deck_type: TarotDeckType
    word: string
}

/**
 * Cartas de tarô da cena atual
 * Corresponde à tabela `current_scene_tarot`
 */
export interface SceneTarot {
    campaign_id: number
    verb_card_id: number | null
    theme_card_id: number | null
    adjective_card_id: number | null
    emotion_card_id: number | null
    drawn_at: string

    // Dados expandidos (join)
    verb?: TarotCard
    theme?: TarotCard
    adjective?: TarotCard
    emotion?: TarotCard
}

/**
 * Cartas da cena para exibição
 */
export interface TarotDisplay {
    verb: string
    theme: string
    adjective: string
    emotion: string
}

/**
 * Intensidade de um estado
 */
export type StateIntensity = 'Leve' | 'Moderado' | 'Grave'

/**
 * Categoria de estado
 */
export type StateCategory = 'Físico' | 'Mental' | 'Social'

/**
 * Estado do catálogo estático
 * Corresponde à tabela `static_states`
 */
export interface GameState {
    id: number
    name: string
    category: StateCategory
    sub_category: string | null
    description_leve: string | null
    description_moderado: string | null
    description_grave: string | null
}

/**
 * Estado ativo em um personagem
 * Corresponde à tabela `active_states`
 */
export interface ActiveState {
    id: string
    character_id: string
    state_id: number
    intensity: StateIntensity
    applied_at_turn: number | null
    applied_at: string

    // Dados do estado (join)
    state?: GameState
}

/**
 * Jogador na sala de jogo (com dados de presença)
 */
export interface GamePlayer {
    id: string
    name: string
    character: string
    characterId: string
    progress: number
    states: ActiveState[]
    isNarrator: boolean
    isCurrentUser: boolean
    isOnline: boolean
    isActiveTurn: boolean
    lastSeen?: Date
    avatar_url?: string
}

/**
 * Estado da cena atual
 */
export interface Scene {
    number: number
    narrator_id: string
    narrator?: Profile
    current_turn_player_id: string | null
    tarot: TarotDisplay | null
}

/**
 * Estado do turno
 */
export interface Turn {
    current_player_id: string
    current_player?: Profile
    scene_number: number
}

/**
 * Resultado de um teste de dificuldade
 */
export interface TestResult {
    character_name: string
    element: string
    difficulty: number
    modifier: number
    final_result: number
    success: boolean
    timestamp: string
}

/**
 * Resultado de combate
 */
export interface CombatResult {
    attacker_name: string
    defender_name: string
    attack_result: number
    defense_result: number
    outcome: 'attack_success' | 'defense_success' | 'draw'
    damage_intensity?: StateIntensity
    applied_state?: string
    timestamp: string
}

/**
 * Níveis de progresso e seus valores em traços
 */
export const PROGRESS_LEVELS = {
    problematico: 1,
    perigoso: 2,
    formidavel: 4,
    epico: 8,
} as const

export type ProgressLevel = keyof typeof PROGRESS_LEVELS
