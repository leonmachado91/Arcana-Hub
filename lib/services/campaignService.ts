/**
 * Serviço de campanhas - abstrai operações de campanhas com Supabase
 * @module campaignService
 */
import { createClient } from '@/lib/supabase/client'
import type {
    Campaign,
    CampaignWithDetails,
    CreateCampaignData,
    CampaignPlayer,
} from '@/lib/types'

const supabase = createClient()

/**
 * Criar nova campanha
 */
export async function createCampaign(data: CreateCampaignData): Promise<Campaign> {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Usuário não autenticado')

    const { data: campaign, error } = await supabase
        .from('campaigns')
        .insert({
            name: data.name,
            description: data.description ?? null,
            host_id: user.id,
        })
        .select()
        .single()

    if (error) throw error

    // Auto-adicionar host como jogador
    await supabase
        .from('campaign_players')
        .insert({
            user_id: user.id,
            campaign_id: campaign.id,
            narration_order: 1,
        })

    return campaign
}

/**
 * Listar campanhas do usuário (como host ou jogador)
 */
export async function listUserCampaigns(): Promise<CampaignWithDetails[]> {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Usuário não autenticado')

    // Buscar campanhas onde o usuário é jogador
    const { data: playerCampaigns, error: playerError } = await supabase
        .from('campaign_players')
        .select('campaign_id')
        .eq('user_id', user.id)

    if (playerError) throw playerError

    const campaignIds = playerCampaigns?.map(pc => pc.campaign_id) ?? []

    if (campaignIds.length === 0) return []

    const { data: campaigns, error } = await supabase
        .from('campaigns')
        .select(`
      *,
      host:profiles!campaigns_host_id_fkey(id, username, avatar_url)
    `)
        .in('id', campaignIds)
        .order('created_at', { ascending: false })

    if (error) throw error

    return campaigns ?? []
}

/**
 * Obter detalhes de uma campanha
 */
export async function getCampaign(campaignId: number): Promise<CampaignWithDetails | null> {
    const { data: campaign, error } = await supabase
        .from('campaigns')
        .select(`
      *,
      host:profiles!campaigns_host_id_fkey(id, username, avatar_url),
      players:campaign_players(
        user_id,
        narration_order,
        joined_at,
        profile:profiles(id, username, avatar_url)
      )
    `)
        .eq('id', campaignId)
        .single()

    if (error) return null
    return campaign
}

/**
 * Entrar em uma campanha via código de convite
 */
export async function joinCampaign(inviteCode: string): Promise<Campaign> {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Usuário não autenticado')

    // Buscar campanha pelo código
    const { data: campaign, error: campaignError } = await supabase
        .from('campaigns')
        .select('*')
        .eq('invite_code', inviteCode.toUpperCase())
        .single()

    if (campaignError || !campaign) {
        throw new Error('Código de convite inválido')
    }

    // Verificar se já é membro
    const { data: existingPlayer } = await supabase
        .from('campaign_players')
        .select('user_id')
        .eq('campaign_id', campaign.id)
        .eq('user_id', user.id)
        .single()

    if (existingPlayer) {
        throw new Error('Você já está nesta campanha')
    }

    // Contar jogadores para definir ordem de narração
    const { count } = await supabase
        .from('campaign_players')
        .select('*', { count: 'exact', head: true })
        .eq('campaign_id', campaign.id)

    // Adicionar como jogador
    const { error: joinError } = await supabase
        .from('campaign_players')
        .insert({
            user_id: user.id,
            campaign_id: campaign.id,
            narration_order: (count ?? 0) + 1,
        })

    if (joinError) throw joinError

    return campaign
}

/**
 * Sair de uma campanha
 */
export async function leaveCampaign(campaignId: number): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Usuário não autenticado')

    const { error } = await supabase
        .from('campaign_players')
        .delete()
        .eq('campaign_id', campaignId)
        .eq('user_id', user.id)

    if (error) throw error
}

/**
 * Atualizar status da campanha (apenas host)
 */
export async function updateCampaignStatus(
    campaignId: number,
    status: Campaign['status']
): Promise<void> {
    const { error } = await supabase
        .from('campaigns')
        .update({ status })
        .eq('id', campaignId)

    if (error) throw error
}

/**
 * Listar jogadores de uma campanha
 */
export async function getCampaignPlayers(campaignId: number): Promise<CampaignPlayer[]> {
    const { data, error } = await supabase
        .from('campaign_players')
        .select(`
      *,
      profile:profiles(id, username, avatar_url, full_name)
    `)
        .eq('campaign_id', campaignId)
        .order('narration_order')

    if (error) throw error
    return data ?? []
}
