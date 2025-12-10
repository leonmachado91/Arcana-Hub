/**
 * Tipos relacionados a personagens
 * @module character.types
 */

/**
 * Elementos do sistema Arcana
 */
export type Element = 'Fogo' | 'Água' | 'Ar' | 'Terra'

/**
 * Pontos de elementos de um personagem
 */
export interface ElementPoints {
    fire: number   // Fogo - Ação, Combate
    water: number  // Água - Percepção, Intuição
    air: number    // Ar - Conhecimento, Comunicação
    earth: number  // Terra - Resistência, Vontade
}

/**
 * Vantagem do catálogo estático
 * Corresponde à tabela `static_advantages`
 */
export interface Advantage {
    id: number
    name: string
    description: string
    element: Element
}

/**
 * Desvantagem do catálogo estático
 * Corresponde à tabela `static_disadvantages`
 */
export interface Disadvantage {
    id: number
    name: string
    description: string
}

/**
 * Personagem completo (visão do dono)
 * Corresponde à tabela `characters` no Supabase
 */
export interface Character {
    id: string
    user_id: string
    campaign_id: number

    // Dados Públicos
    name: string
    image_url: string | null
    progress_track: number // 0-40

    // Dados Semi-Públicos
    age: number | null
    physical_description: string | null
    personality_traits: string[]

    // Dados Secretos (apenas o dono vê)
    backstory: string | null
    secret: string | null
    objective: string | null

    // Pontos de Elementos (secretos)
    fire_points: number
    water_points: number
    air_points: number
    earth_points: number

    created_at: string
    updated_at: string
}

/**
 * Personagem público (visão de outros jogadores)
 * Corresponde à view `public_characters`
 */
export interface PublicCharacter {
    id: string
    user_id: string
    campaign_id: number
    name: string
    image_url: string | null
    progress_track: number
    age: number | null
    physical_description: string | null
    personality_traits: string[]

    // Dados do jogador (join com profiles)
    player_name: string | null
    player_avatar: string | null
}

/**
 * Vantagem selecionada por um personagem
 */
export interface CharacterAdvantage {
    character_id: string
    advantage_id: number
    advantage?: Advantage
}

/**
 * Desvantagem selecionada por um personagem
 */
export interface CharacterDisadvantage {
    character_id: string
    disadvantage_id: number
    disadvantage?: Disadvantage
}

/**
 * Dados para criar um personagem
 */
export interface CreateCharacterData {
    name: string
    campaign_id: number
    age?: number
    physical_description?: string
    personality_traits?: string[]
    backstory?: string
    objective?: string
    image_url?: string
}

/**
 * Dados do formulário de criação de personagem (multi-step)
 */
export interface CharacterFormData {
    // Step 1: Segredo (atribuído pelo sistema)
    secret: string

    // Step 2: Informações básicas
    name: string
    age: string
    physical_description: string
    image_url: string | null

    // Step 3: Background
    personality_traits: string[]
    backstory: string
    objective: string

    // Step 4: Vantagens e Desvantagens
    advantages: number[]
    disadvantages: number[]
}
