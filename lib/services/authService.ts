/**
 * Serviço de autenticação - abstrai operações de auth com Supabase
 * @module authService
 */
import { createClient } from '@/lib/supabase/client'
import type { User, Profile, ProfileFormData } from '@/lib/types'

const supabase = createClient()

/**
 * Cadastrar novo usuário com email e senha
 */
export async function signUp(email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
    })

    if (error) throw error
    return data
}

/**
 * Login com email e senha
 */
export async function signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) throw error
    return data
}

/**
 * Logout do usuário atual
 */
export async function signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
}

/**
 * Obter sessão atual
 */
export async function getSession() {
    const { data: { session }, error } = await supabase.auth.getSession()
    if (error) throw error
    return session
}

/**
 * Obter usuário atual com perfil
 */
export async function getCurrentUser(): Promise<User | null> {
    const { data: { user }, error } = await supabase.auth.getUser()

    if (error || !user) return null

    // Buscar perfil do usuário
    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

    return {
        id: user.id,
        email: user.email ?? '',
        profile: profile ?? null,
    }
}

/**
 * Atualizar perfil do usuário
 */
export async function updateProfile(userId: string, data: ProfileFormData): Promise<Profile> {
    const { data: profile, error } = await supabase
        .from('profiles')
        .update({
            username: data.username,
            full_name: data.full_name,
            avatar_url: data.avatar_url,
            updated_at: new Date().toISOString(),
        })
        .eq('id', userId)
        .select()
        .single()

    if (error) throw error
    return profile
}

/**
 * Listener para mudanças de auth state
 */
export function onAuthStateChange(callback: (user: User | null) => void) {
    return supabase.auth.onAuthStateChange(async (event, session) => {
        if (session?.user) {
            const user = await getCurrentUser()
            callback(user)
        } else {
            callback(null)
        }
    })
}
