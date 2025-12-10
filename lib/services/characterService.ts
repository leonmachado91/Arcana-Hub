/**
 * Serviço de personagens - abstrai operações de personagens com Supabase
 * @module characterService
 */
import { createClient } from '@/lib/supabase/client'
import type {
    Character,
    PublicCharacter,
    CreateCharacterData,
    CharacterFormData,
    Advantage,
    Disadvantage,
} from '@/lib/types'

const supabase = createClient()

/**
 * Criar novo personagem
 */
export async function createCharacter(data: CreateCharacterData): Promise<Character> {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Usuário não autenticado')

    const { data: character, error } = await supabase
        .from('characters')
        .insert({
            user_id: user.id,
            campaign_id: data.campaign_id,
            name: data.name,
            age: data.age ?? null,
            physical_description: data.physical_description ?? null,
            personality_traits: data.personality_traits ?? [],
            backstory: data.backstory ?? null,
            objective: data.objective ?? null,
            image_url: data.image_url ?? null,
        })
        .select()
        .single()

    if (error) throw error
    return character
}

/**
 * Obter personagem do usuário em uma campanha
 */
export async function getMyCharacter(campaignId: number): Promise<Character | null> {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const { data, error } = await supabase
        .from('characters')
        .select('*')
        .eq('campaign_id', campaignId)
        .eq('user_id', user.id)
        .single()

    if (error) return null
    return data
}

/**
 * Obter personagens públicos de uma campanha
 */
export async function getCampaignCharacters(campaignId: number): Promise<PublicCharacter[]> {
    const { data, error } = await supabase
        .from('public_characters')
        .select('*')
        .eq('campaign_id', campaignId)

    if (error) throw error
    return data ?? []
}

/**
 * Atualizar personagem
 */
export async function updateCharacter(
    characterId: string,
    updates: Partial<Character>
): Promise<Character> {
    const { data, error } = await supabase
        .from('characters')
        .update(updates)
        .eq('id', characterId)
        .select()
        .single()

    if (error) throw error
    return data
}

/**
 * Adicionar vantagem ao personagem
 */
export async function addAdvantage(characterId: string, advantageId: number): Promise<void> {
    const { error } = await supabase
        .from('character_advantages')
        .insert({
            character_id: characterId,
            advantage_id: advantageId,
        })

    if (error) throw error
}

/**
 * Remover vantagem do personagem
 */
export async function removeAdvantage(characterId: string, advantageId: number): Promise<void> {
    const { error } = await supabase
        .from('character_advantages')
        .delete()
        .eq('character_id', characterId)
        .eq('advantage_id', advantageId)

    if (error) throw error
}

/**
 * Adicionar desvantagem ao personagem
 */
export async function addDisadvantage(characterId: string, disadvantageId: number): Promise<void> {
    const { error } = await supabase
        .from('character_disadvantages')
        .insert({
            character_id: characterId,
            disadvantage_id: disadvantageId,
        })

    if (error) throw error
}

/**
 * Remover desvantagem do personagem
 */
export async function removeDisadvantage(characterId: string, disadvantageId: number): Promise<void> {
    const { error } = await supabase
        .from('character_disadvantages')
        .delete()
        .eq('character_id', characterId)
        .eq('disadvantage_id', disadvantageId)

    if (error) throw error
}

/**
 * Listar todas as vantagens disponíveis
 */
export async function listAdvantages(): Promise<Advantage[]> {
    const { data, error } = await supabase
        .from('static_advantages')
        .select('*')
        .order('element')
        .order('name')

    if (error) throw error
    return data ?? []
}

/**
 * Listar todas as desvantagens disponíveis
 */
export async function listDisadvantages(): Promise<Disadvantage[]> {
    const { data, error } = await supabase
        .from('static_disadvantages')
        .select('*')
        .order('name')

    if (error) throw error
    return data ?? []
}

/**
 * Atualizar trilha de progresso
 */
export async function updateProgress(characterId: string, progress: number): Promise<void> {
    const { error } = await supabase
        .from('characters')
        .update({ progress_track: Math.min(40, Math.max(0, progress)) })
        .eq('id', characterId)

    if (error) throw error
}

/**
 * Atribuir segredo ao personagem
 */
export async function assignSecret(characterId: string, secret: string): Promise<void> {
    const { error } = await supabase
        .from('characters')
        .update({ secret })
        .eq('id', characterId)

    if (error) throw error
}
