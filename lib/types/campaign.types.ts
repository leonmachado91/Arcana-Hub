/**
 * Tipos relacionados a campanhas
 * @module campaign.types
 */

import type { Profile } from './user.types'

/**
 * Status possíveis de uma campanha
 */
export type CampaignStatus =
    | 'creating'           // Aguardando jogadores
    | 'world_creation'     // Criação colaborativa do mundo
    | 'character_creation' // Jogadores criando personagens
    | 'in_progress'        // Jogo em andamento
    | 'paused'             // Pausada
    | 'archived'           // Arquivada/finalizada

/**
 * Campanha de RPG
 * Corresponde à tabela `campaigns` no Supabase
 */
export interface Campaign {
    id: number
    created_at: string
    name: string
    description: string | null
    host_id: string
    invite_code: string | null
    status: CampaignStatus

    // Parâmetros do mundo (definidos na criação colaborativa)
    world_genre: string | null
    world_adjective: string | null
    world_location: string | null
    world_era: string | null

    // Estado do jogo
    current_scene: number
    current_narrator_id: string | null
    current_turn_player_id: string | null
    creation_step: number
}

/**
 * Jogador em uma campanha
 * Corresponde à tabela `campaign_players` no Supabase
 */
export interface CampaignPlayer {
    user_id: string
    campaign_id: number
    narration_order: number | null
    joined_at: string

    // Dados do perfil (join com profiles)
    profile?: Profile
}

/**
 * Campanha com dados expandidos (para listagem)
 */
export interface CampaignWithDetails extends Campaign {
    host?: Profile
    players?: CampaignPlayer[]
    player_count?: number
}

/**
 * Dados para criar uma nova campanha
 */
export interface CreateCampaignData {
    name: string
    description?: string
}

/**
 * Declaração sobre o mundo (fase de criação)
 */
export interface CampaignDeclaration {
    id: number
    campaign_id: number
    author_user_id: string
    declaration_text: string
    created_at: string
}

/**
 * Segredo no pool (antes da distribuição)
 */
export interface CampaignSecret {
    id: number
    campaign_id: number
    author_user_id: string
    secret_text: string
    assigned_to_user_id: string | null
    created_at: string
}
