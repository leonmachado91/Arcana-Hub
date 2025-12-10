/**
 * Store de usuário - gerencia estado de autenticação e perfil
 * @module userStore
 */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Profile, AuthState } from '@/lib/types'

interface UserStore extends AuthState {
    // Actions
    setUser: (user: User | null) => void
    setProfile: (profile: Profile) => void
    setLoading: (isLoading: boolean) => void
    setError: (error: string | null) => void
    logout: () => void
    reset: () => void
}

const initialState: AuthState = {
    user: null,
    isLoading: true,
    isAuthenticated: false,
    error: null,
}

/**
 * Store global para gerenciamento do estado do usuário
 * Persiste dados básicos no localStorage para melhor UX
 */
export const useUserStore = create<UserStore>()(
    persist(
        (set, get) => ({
            ...initialState,

            setUser: (user) => set({
                user,
                isAuthenticated: !!user,
                isLoading: false,
                error: null,
            }),

            setProfile: (profile) => {
                const currentUser = get().user
                if (currentUser) {
                    set({
                        user: { ...currentUser, profile }
                    })
                }
            },

            setLoading: (isLoading) => set({ isLoading }),

            setError: (error) => set({ error, isLoading: false }),

            logout: () => set({
                user: null,
                isAuthenticated: false,
                error: null,
            }),

            reset: () => set(initialState),
        }),
        {
            name: 'arcana-user-store',
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
)
