/**
 * Serviço de storage - abstrai operações de upload de arquivos com Supabase Storage
 * @module storageService
 */
import { createClient } from '@/lib/supabase/client'

const supabase = createClient()

/**
 * Upload de avatar do usuário
 * @param userId - ID do usuário
 * @param file - Arquivo de imagem
 * @returns URL pública do avatar
 */
export async function uploadAvatar(userId: string, file: File): Promise<string> {
    const fileExt = file.name.split('.').pop()
    const fileName = `${userId}/avatar.${fileExt}`

    const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file, {
            upsert: true,
            contentType: file.type,
        })

    if (uploadError) throw uploadError

    const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName)

    return publicUrl
}

/**
 * Upload de imagem do personagem
 * @param characterId - ID do personagem
 * @param file - Arquivo de imagem
 * @returns URL pública da imagem
 */
export async function uploadCharacterImage(characterId: string, file: File): Promise<string> {
    const fileExt = file.name.split('.').pop()
    const fileName = `${characterId}/portrait.${fileExt}`

    const { error: uploadError } = await supabase.storage
        .from('character-images')
        .upload(fileName, file, {
            upsert: true,
            contentType: file.type,
        })

    if (uploadError) throw uploadError

    const { data: { publicUrl } } = supabase.storage
        .from('character-images')
        .getPublicUrl(fileName)

    return publicUrl
}

/**
 * Deletar avatar do usuário
 * @param userId - ID do usuário
 */
export async function deleteAvatar(userId: string): Promise<void> {
    const { data: files } = await supabase.storage
        .from('avatars')
        .list(userId)

    if (files && files.length > 0) {
        const filesToRemove = files.map(f => `${userId}/${f.name}`)
        await supabase.storage.from('avatars').remove(filesToRemove)
    }
}

/**
 * Deletar imagem do personagem
 * @param characterId - ID do personagem
 */
export async function deleteCharacterImage(characterId: string): Promise<void> {
    const { data: files } = await supabase.storage
        .from('character-images')
        .list(characterId)

    if (files && files.length > 0) {
        const filesToRemove = files.map(f => `${characterId}/${f.name}`)
        await supabase.storage.from('character-images').remove(filesToRemove)
    }
}

/**
 * Validar arquivo de imagem
 * @param file - Arquivo para validar
 * @param maxSizeMB - Tamanho máximo em MB (padrão: 5MB)
 */
export function validateImageFile(file: File, maxSizeMB: number = 5): void {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

    if (!validTypes.includes(file.type)) {
        throw new Error('Formato de arquivo inválido. Use JPG, PNG, WebP ou GIF.')
    }

    const maxSizeBytes = maxSizeMB * 1024 * 1024
    if (file.size > maxSizeBytes) {
        throw new Error(`Arquivo muito grande. Máximo: ${maxSizeMB}MB`)
    }
}
