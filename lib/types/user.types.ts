/**
 * Tipos relacionados a usuários e perfis
 * @module user.types
 */

/**
 * Perfil público do usuário (dados visíveis para outros)
 * Corresponde à tabela `profiles` no Supabase
 */
export interface Profile {
  id: string
  username: string | null
  full_name: string | null
  avatar_url: string | null
  updated_at: string | null
}

/**
 * Usuário autenticado com dados de sessão
 * Combina dados do Supabase Auth com o perfil
 */
export interface User {
  id: string
  email: string
  profile: Profile | null
}

/**
 * Dados para criar/atualizar um perfil
 */
export interface ProfileFormData {
  username: string
  full_name?: string
  avatar_url?: string
}

/**
 * Estado de autenticação do usuário
 */
export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  error: string | null
}
